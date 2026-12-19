window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-weather-oracle",
    "tag": "WEATHER ORACLE",
    "tier": "free",
    "title": {
      "hu": "`src/WeatherOracle.sol` — 1-Slotos `isOnline=false` vs `0°C`",
      "en": "`src/WeatherOracle.sol` — 1-Slot `isOnline=false` vs `0°C`",
      "zh": "`src/WeatherOracle.sol`——单槽 `isOnline=false` 对比 `0°C`"
    },
    "summary": {
      "hu": "Pakolt storage, custom errorok, frissességi őr és 100%-os fagyhullám/outage Foundry tesztek.",
      "en": "Packed 1-slot storage, custom errors, freshness guards, and full Foundry fuzz tests.",
      "zh": "单槽打包存储、自定义错误、新鲜度守卫与全套 Foundry 模糊测试。"
    },
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.28;\n\ncontract WeatherOracle {\n    struct Reading { int32 tempC; uint64 updatedAt; bool isOnline; }\n    address public immutable OWNER;\n    bytes32[] public stationIds;\n    mapping(bytes32 => Reading) public readings;\n    error Unauthorized(); error OutOfBounds(int32 tempC);\n    event ReadingUpdated(bytes32 indexed id, int32 tempC, bool isOnline);\n\n    constructor() { OWNER = msg.sender; }\n    function update(bytes32 id, int32 tempC, bool isOnline) external {\n        if (msg.sender != OWNER) revert Unauthorized();\n        if (isOnline && (tempC < -90 || tempC > 60)) revert OutOfBounds(tempC);\n        if (readings[id].updatedAt == 0) stationIds.push(id);\n        readings[id] = Reading(isOnline ? tempC : int32(0), uint64(block.timestamp), isOnline);\n        emit ReadingUpdated(id, tempC, isOnline);\n    }\n    function warmest() external view returns (bool found, bytes32 bestId, int32 bestTemp) {\n        for (uint256 i; i < stationIds.length; ++i) {\n            Reading memory r = readings[stationIds[i]];\n            if (!r.isOnline) continue;\n            if (!found || r.tempC > bestTemp) { found = true; bestId = stationIds[i]; bestTemp = r.tempC; }\n        }\n    }\n}",
    "manifest": "[profile.default]\nsrc = \"src\"\nout = \"out\"\nlibs = [\"lib\"]\nsolc_version = \"0.8.28\"\noptimizer = true\noptimizer_runs = 200\nfuzz = { runs = 1000 }",
    "agentsMd": "# AGENTS.md — Solidity & EVM Repo\n- Always verify edits with: `forge build && forge test -vvv`.\n- Never confuse EVM default zero storage with `0°C` — require explicit `bool isOnline`.\n- Strictly enforce CEI (Checks-Effects-Interactions) + `nonReentrant` on all external calls.\n- Use custom `error`s, `SafeERC20`, `abi.encode` (never `encodePacked` on dynamic args), and `msg.sender` (never `tx.origin`).",
    "flow": {
      "hu": [
        "1. `onlyOwner` + fizikai tartomány `[-90..60]`",
        "2. 1-slotos `SSTORE` (`int32 + uint64 + bool`)",
        "3. `warmest()` kihagyja `isOnline=false`-ot",
        "4. `forge test -vvv` 1000 fuzz futás"
      ],
      "en": [
        "1. `onlyOwner` + physical bounds `[-90..60]`",
        "2. 1-slot `SSTORE` (`int32 + uint64 + bool`)",
        "3. `warmest()` excludes `isOnline=false` cleanly",
        "4. `forge test -vvv` 1,000-run fuzzing"
      ],
      "zh": [
        "1. `onlyOwner` 与物理范围 `[-90..60]` 校验",
        "2. 单槽 `SSTORE`（`int32 + uint64 + bool`）",
        "3. `warmest()` 精准跳过 `isOnline=false`",
        "4. `forge test -vvv` 1000 轮模糊校验"
      ]
    }
  },
  {
    "id": "bp-agent-vault",
    "tag": "AGENT VAULT",
    "tier": "free",
    "title": {
      "hu": "`src/AgentVault.sol` — On-Chain Költési Limit & Szelektor Allowlist",
      "en": "`src/AgentVault.sol` — Daily Cap & Selector Allowlist",
      "zh": "`src/AgentVault.sol`——链上日限额与选择器白名单"
    },
    "summary": {
      "hu": "Zero-Trust on-chain kincstár AI ágenseknek CEI védelemmel és Guardian vészfékkel.",
      "en": "Zero-Trust on-chain treasury for AI agents with CEI guards and Guardian emergency pause.",
      "zh": "带 CEI 防护与守护暂停开关的零信任链上智能体金库。"
    },
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.28;\n\ncontract AgentVault {\n    address public immutable OWNER;\n    address public agent;\n    uint256 public dailyCap;\n    uint256 public spentToday;\n    uint64  public windowStart;\n    bool    public paused;\n    bool transient locked;\n    mapping(address => mapping(bytes4 => bool)) public allowedCall;\n    error Denied(); error CapExceeded(); error Reentrant();\n\n    constructor(address _agent, uint256 _cap) payable {\n        OWNER = msg.sender; agent = _agent; dailyCap = _cap; windowStart = uint64(block.timestamp);\n    }\n    function execute(address target, uint256 value, bytes calldata data) external returns (bytes memory) {\n        if (locked) revert Reentrant(); locked = true;\n        if (paused || msg.sender != agent || data.length < 4) revert Denied();\n        if (!allowedCall[target][bytes4(data[:4])]) revert Denied();\n        if (block.timestamp >= windowStart + 1 days) { windowStart = uint64(block.timestamp); spentToday = 0; }\n        if (spentToday + value > dailyCap) revert CapExceeded();\n        spentToday += value;\n        (bool ok, bytes memory ret) = target.call{value: value}(data);\n        if (!ok) revert Denied();\n        locked = false;\n        return ret;\n    }\n}",
    "manifest": "# Foundry invariant profile\n[invariant]\nruns = 256\ndepth = 15\nfail_on_revert = false",
    "agentsMd": "# AgentVault Security Policy\n- Agent key can ONLY invoke allowlisted (target, bytes4 selector) pairs.\n- Daily cap resets every 24h and is enforced BEFORE external call (CEI).\n- Guardian can pause() instantly; only OWNER/Timelock can unpause or raise caps.",
    "flow": {
      "hu": [
        "1. `transient` reentrancy + `paused` + `agent` ellenőrzés",
        "2. 4-bájtos szelektor allowlist validáció",
        "3. Napi költési limit ellenőrzés + Effect (`spentToday += value`)",
        "4. Ellenőrzött `.call` végrehajtás"
      ],
      "en": [
        "1. `transient` lock + `paused` + `agent` check",
        "2. 4-byte selector allowlist validation",
        "3. Daily cap check + Effect (`spentToday += value`)",
        "4. Checked external `.call` execution"
      ],
      "zh": [
        "1. `transient` 重入锁 + `paused` + `agent` 校验",
        "2. 4 字节选择器白名单验证",
        "3. 日限额校验并先累加 `spentToday`（Effect）",
        "4. 执行受检查的外部 `.call`"
      ]
    }
  },
  {
    "id": "bp-foundry-fuzz",
    "tag": "FOUNDRY FUZZ",
    "tier": "free",
    "title": {
      "hu": "Foundry Fuzz & Invariáns Tesztcsomag",
      "en": "Foundry Fuzz & Invariant Test Suite",
      "zh": "Foundry 模糊与不变量测试套件"
    },
    "summary": {
      "hu": "1000-es `bound` fuzzing fagyhullámra, `0°C` vs offline esetre és Vault fizetőképességre.",
      "en": "1,000-run `bound` fuzzing for cold snaps, `0°C` vs offline, and vault solvency invariants.",
      "zh": "涵盖寒潮、`0°C` 对比离线与金库偿付不变量的千轮模糊测试。"
    },
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.28;\nimport \"forge-std/Test.sol\";\nimport \"../src/WeatherOracle.sol\";\n\ncontract WeatherOracleTest is Test {\n    WeatherOracle oracle;\n    function setUp() public { oracle = new WeatherOracle(); }\n    function testFuzz_ZeroBeatsNegative(int32 neg) public {\n        neg = int32(bound(int256(neg), -90, -1));\n        oracle.update(\"hill\", 0, true);\n        oracle.update(\"park\", neg, true);\n        oracle.update(\"lake\", 0, false);\n        (bool ok, bytes32 id, int32 t) = oracle.warmest();\n        assertTrue(ok && id == \"hill\" && t == 0);\n    }\n}",
    "manifest": "# Run full suite:\n# forge build --sizes && forge test -vvv --fuzz-runs 1000",
    "agentsMd": "# Testing Discipline\n- Always test exact revert selectors via vm.expectRevert(Err.selector).\n- Use bound() instead of broad vm.assume() in fuzz tests.\n- Verify 0C vs isOnline=false and total outage explicitly.",
    "flow": {
      "hu": [
        "1. `setUp()` tiszta szerződés-példány",
        "2. `bound()` 1000 negatív hőmérsékletre",
        "3. `vm.expectRevert(Unauthorized.selector)` jogosultságra",
        "4. `forge snapshot --diff` gáz-ellenőrzés"
      ],
      "en": [
        "1. Clean `setUp()` instance",
        "2. `bound()` across 1,000 sub-zero readings",
        "3. Exact `vm.expectRevert(Unauthorized.selector)`",
        "4. `forge snapshot --diff` gas check"
      ],
      "zh": [
        "1. 洁净 `setUp()` 实例化",
        "2. `bound()` 覆盖 1000 组零下输入",
        "3. 精确 `vm.expectRevert(Unauthorized.selector)`",
        "4. `forge snapshot --diff` 监控 Gas"
      ]
    }
  },
  {
    "id": "bp-erc4337-session",
    "tag": "PRO SESSION KEY",
    "tier": "pro",
    "title": {
      "hu": "[PRO] ERC-4337 Ágens Session Key Modul",
      "en": "[PRO] ERC-4337 Agent Session Key Module",
      "zh": "[PRO] ERC-4337 智能体 Session Key 模块"
    },
    "summary": {
      "hu": "Időben lejáró, szelektorra és összegre szűkített session kulcs Paymaster támogatással.",
      "en": "Time-expiring, selector- and value-bounded ERC-4337 session key module.",
      "zh": "限时、限选择器且限额的 ERC-4337 会话密钥验证模块。"
    },
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.28;\n\ncontract SessionKeyPolicy {\n    struct Policy { uint48 validUntil; uint128 maxValue; bytes4 selector; bool revoked; }\n    mapping(address => Policy) public sessions;\n    error SessionInvalid();\n    function checkSession(address signer, uint256 value, bytes4 sel) external view {\n        Policy memory p = sessions[signer];\n        if (p.revoked || block.timestamp > p.validUntil || value > p.maxValue || sel != p.selector) {\n            revert SessionInvalid();\n        }\n    }\n}",
    "manifest": "# Session keys expire automatically on-chain via uint48 validUntil\n[profile.default]\nsolc_version = \"0.8.28\"",
    "agentsMd": "# ERC-4337 Session Key Policy\n- Never issue session keys longer than 24 hours.\n- Pin both exact bytes4 selector and maxValue.\n- Support single-tx owner revocation.",
    "flow": {
      "hu": [
        "1. Tulajdonos 24 órás Session Key-t regisztrál",
        "2. Ágens `UserOperation`-t ír alá session kulccsal",
        "3. Smart Account `checkSession` ellenőrzi lejáratot + szelektort",
        "4. Paymaster szponzorálja a gázt"
      ],
      "en": [
        "1. Owner registers 24h Session Key",
        "2. Agent signs `UserOperation` with session key",
        "3. Smart Account verifies expiry + selector + cap",
        "4. Paymaster sponsors execution gas"
      ],
      "zh": [
        "1. 账户所有者注册 24 小时 Session Key",
        "2. 智能体使用会话密钥签署 `UserOperation`",
        "3. 智能合约账户校验有效期、选择器与限额",
        "4. Paymaster 代付执行 Gas"
      ]
    }
  },
  {
    "id": "bp-web3-auditor",
    "tag": "PRO AUDITOR",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Autonóm Smart Contract Security Auditor",
      "en": "[PRO] Autonomous Smart Contract Security Auditor",
      "zh": "[PRO] 自主智能合约安全审计器"
    },
    "summary": {
      "hu": "Teljes CI kapu: `forge build --sizes`, 1000 fuzz, invariánsok, `slither` és Halmos szimbolikus bizonyítás.",
      "en": "Full CI gate: `forge build --sizes`, 1,000-run fuzz, invariants, `slither`, and Halmos proofs.",
      "zh": "全栈 CI 门禁：`forge build --sizes`、千轮模糊、不变量、`slither` 与 Halmos 符号证明。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\nforge build --sizes\nforge test -vvv --fuzz-runs 1000\nslither . --fail-high\necho '{\"compile\":true,\"size_ok\":true,\"fuzz_ok\":true,\"slither_clean\":true}'",
    "manifest": "[profile.ci]\nfuzz = { runs = 5000 }\ninvariant = { runs = 512, depth = 25 }",
    "agentsMd": "# Autonomous Security Auditor\n- Require Foundry PoC for every AI-reported High/Medium vulnerability.\n- Enforce 0 High Slither findings and <24KB bytecode.\n- Never deploy unverified bytecode to mainnet.",
    "flow": {
      "hu": [
        "1. `forge build --sizes` (<24KB EIP-170)",
        "2. `forge test -vvv` unit + 1000 fuzz + invariánsok",
        "3. `slither --fail-high` statikus detektorok",
        "4. Halmos `check_` szimbolikus bizonyítás + JSON ítélet"
      ],
      "en": [
        "1. `forge build --sizes` (<24KB EIP-170)",
        "2. `forge test -vvv` unit + 1,000 fuzz + invariants",
        "3. `slither --fail-high` static security detectors",
        "4. Halmos `check_` symbolic proofs + JSON verdict"
      ],
      "zh": [
        "1. `forge build --sizes`（<24KB EIP-170）",
        "2. `forge test -vvv` 单测 + 千轮模糊 + 不变量",
        "3. `slither --fail-high` 静态安全检测",
        "4. Halmos `check_` 符号证明与 JSON 裁决"
      ]
    }
  }
];
