window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "EVM üres mapping slot",
        "en": "Uninitialized EVM Mapping",
        "zh": "未初始化的 EVM Mapping"
      },
      "prompt": {
        "hu": "Mit olvas ki `readings[\"lake\"]`, ha még sosem írtunk bele?",
        "en": "What does `readings[\"lake\"]` return before any write?",
        "zh": "从未写入过时，读取 `readings[\"lake\"]` 返回什么？"
      },
      "code": "struct Reading { int32 tempC; bool isOnline; }\nmapping(bytes32 => Reading) public readings;",
      "options": [
        {
          "hu": "`Reading(0, false)` — ezért tudjuk, hogy offline, nem `0°C`!",
          "en": "`Reading(0, false)` — which cleanly proves offline rather than `0°C`!",
          "zh": "`Reading(0, false)`——借此清晰判定离线而非 `0°C`！"
        },
        {
          "hu": "`null`",
          "en": "`null`",
          "zh": "`null`"
        },
        {
          "hu": "Revertel",
          "en": "Reverts",
          "zh": "直接回滚"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Minden nem írt EVM slot csupa 0 bit (`int32(0)`, `false`).",
        "en": "Every untouched EVM slot reads all-zero bits (`0`, `false`).",
        "zh": "未写入的 EVM 槽位全零比特（`0`、`false`）。"
      }
    },
    {
      "title": {
        "hu": "Solidity egész osztás csonkítása",
        "en": "Solidity Integer Truncation",
        "zh": "Solidity 整数除法截断"
      },
      "prompt": {
        "hu": "Mi lesz `fee` értéke?",
        "en": "What does `fee` evaluate to?",
        "zh": "`fee` 的计算结果是什么？"
      },
      "code": "uint256 fee = (500 / 10_000) * 25;",
      "options": [
        "0",
        "1",
        "125"
      ],
      "answer": 0,
      "explain": {
        "hu": "`500 / 10_000 == 0`! Szorozz előbb: `(500 * 25) / 10_000 == 1`.",
        "en": "`500 / 10_000 == 0`! Multiply first: `(500 * 25) / 10_000 == 1`.",
        "zh": "`500 / 10_000 == 0`！必须先乘后除：`(500 * 25) / 10_000 == 1`。"
      }
    },
    {
      "title": {
        "hu": "Solidity 0.8 alulcsordulás",
        "en": "Solidity 0.8 Underflow",
        "zh": "Solidity 0.8 下溢检查"
      },
      "prompt": {
        "hu": "Mi történik ezen a soron Solidity 0.8.28-ban?",
        "en": "What happens on this line in Solidity 0.8.28?",
        "zh": "Solidity 0.8.28 中执行这行会发生什么？"
      },
      "code": "uint256 x = 0;\nx = x - 1;",
      "options": [
        {
          "hu": "Automatikusan visszagörget (`Panic(0x11)` arithmetic underflow)",
          "en": "Reverts automatically with `Panic(0x11)` arithmetic underflow",
          "zh": "自动回滚并抛出 `Panic(0x11)` 算术下溢"
        },
        {
          "hu": "`x` értéke `-1` lesz",
          "en": "`x` becomes `-1`",
          "zh": "`x` 变成 `-1`"
        },
        {
          "hu": "`x` marad `0`",
          "en": "`x` stays `0`",
          "zh": "`x` 保持 `0`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "0.8+ alapértelmezetten ellenőrzött aritmetikát használ.",
        "en": "Solidity 0.8+ enforces checked math by default.",
        "zh": "0.8+ 默认开启算术溢出检查。"
      }
    },
    {
      "title": {
        "hu": "`abi.encodePacked` ütközés",
        "en": "`abi.encodePacked` Collision",
        "zh": "`abi.encodePacked` 碰撞"
      },
      "prompt": {
        "hu": "Igaz-e az alábbi egyenlőség?",
        "en": "Does this equality evaluate to `true`?",
        "zh": "下列等式是否为 `true`？"
      },
      "code": "keccak256(abi.encodePacked(\"ab\", \"c\")) == keccak256(abi.encodePacked(\"a\", \"bc\"))",
      "options": [
        {
          "hu": "Igaz (`true`) — ezért használj `abi.encode`-ot dinamikus típusoknál!",
          "en": "`true` — which is why you MUST use `abi.encode` for dynamic types!",
          "zh": "`true`——因此动态类型哈希必须用 `abi.encode`！"
        },
        {
          "hu": "Hamis (`false`)",
          "en": "`false`",
          "zh": "`false`"
        },
        {
          "hu": "Fordítási hiba",
          "en": "Compile error",
          "zh": "编译错误"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Mindkettő pontosan az `\"abc\"` bájtsorozatot adja `encodePacked`-del.",
        "en": "Both pack into the exact same `\"abc\"` bytes.",
        "zh": "两者打包后都是完全相同的 `\"abc\"` 字节。"
      }
    },
    {
      "title": {
        "hu": "Struct Packing slotszám",
        "en": "Struct Packing Slot Count",
        "zh": "结构体槽位计数"
      },
      "prompt": {
        "hu": "Hány 32-bájtos storage slotot foglal ez a struct?",
        "en": "How many 32-byte slots does this struct use?",
        "zh": "这个结构体占用几个 32 字节槽？"
      },
      "code": "struct Reading { int32 tempC; uint64 updatedAt; bool isOnline; }",
      "options": [
        "1",
        "3",
        "2"
      ],
      "answer": 0,
      "explain": {
        "hu": "4 + 8 + 1 = 13 bájt <= 32 bájt — 1etlen storage slot!",
        "en": "4 + 8 + 1 = 13 bytes <= 32 bytes — packs cleanly into 1 slot!",
        "zh": "4+8+1=13 字节 <= 32 字节，仅占 1 个槽！"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Helyes CEI `withdraw()` sorrend",
        "en": "Correct CEI `withdraw()` Order",
        "zh": "正确的 CEI `withdraw()` 顺序"
      },
      "hint": {
        "hu": "1. Check (`amt == 0`) -> 2. Effect (`balances[msg.sender] = 0`) -> 3. Interaction (`.call`) -> 4. `if (!ok) revert`!",
        "en": "1. Check -> 2. Effect (`balances = 0`) -> 3. `.call` -> 4. Check `ok`!",
        "zh": "1. 检查 -> 2. 清零状态 -> 3. 外部 `.call` -> 4. 检查 `ok`！"
      },
      "correctLines": [
        "uint256 amt = balances[msg.sender];",
        "if (amt == 0) revert ZeroBalance();",
        "balances[msg.sender] = 0;",
        "(bool ok, ) = msg.sender.call{value: amt}(\"\");",
        "if (!ok) revert TransferFailed();"
      ],
      "scrambledOrder": [
        0,
        3,
        2,
        1,
        4
      ]
    },
    {
      "title": {
        "hu": "Foundry jogosultság-teszt",
        "en": "Foundry Auth Revert Test",
        "zh": "Foundry 权限回滚测试"
      },
      "hint": {
        "hu": "`vm.prank` -> `vm.expectRevert(Unauthorized.selector)` -> a tényleges szerződéshívás!",
        "en": "`vm.prank` -> `vm.expectRevert` -> target call!",
        "zh": "先 `vm.prank` -> 再 `vm.expectRevert` -> 最后调用目标函数！"
      },
      "correctLines": [
        "function testNonOwnerReverts() public {",
        "    vm.prank(address(0xBEEF));",
        "    vm.expectRevert(Unauthorized.selector);",
        "    oracle.update(\"hill\", 0, true);",
        "}"
      ],
      "scrambledOrder": [
        0,
        3,
        1,
        2,
        4
      ]
    },
    {
      "title": {
        "hu": "AgentVault Zero-Trust végrehajtás",
        "en": "AgentVault Zero-Trust Execute",
        "zh": "AgentVault 零信任执行顺序"
      },
      "hint": {
        "hu": "Szelektor allowlist -> napi limit ellenőrzés -> `spentToday += value` (Effect) -> `target.call`!",
        "en": "Selector allowlist -> cap check -> update `spentToday` -> `target.call`!",
        "zh": "选择器白名单 -> 限额检查 -> 更新 `spentToday` -> `target.call`！"
      },
      "correctLines": [
        "if (!allowedCall[target][bytes4(data[:4])]) revert Denied();",
        "if (spentToday + value > dailyCap) revert CapExceeded();",
        "spentToday += value;",
        "(bool ok, ) = target.call{value: value}(data);"
      ],
      "scrambledOrder": [
        3,
        0,
        2,
        1
      ]
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "EVM Security Aréna #1: Reentrancy",
        "en": "EVM Security Arena #1: Reentrancy Bug",
        "zh": "EVM 安全竞技场 #1：重入漏洞"
      },
      "scenario": {
        "hu": "Mi a kritikus hiba ebben a kifizető függvényben?",
        "en": "What is the critical vulnerability in this withdrawal function?",
        "zh": "这个提款函数的致命漏洞是什么？"
      },
      "code": "function withdraw() external {\n    uint256 a = balances[msg.sender];\n    (bool ok, ) = msg.sender.call{value: a}(\"\");\n    require(ok);\n    balances[msg.sender] = 0;\n}",
      "options": [
        {
          "hu": "CEI sértés (visszatámadás!): `balances[msg.sender] = 0` a `.call` ELŐTT kell legyen (+ `nonReentrant`)!",
          "en": "CEI violation (reentrancy!): `balances[msg.sender] = 0` MUST run BEFORE `.call` (plus `nonReentrant`)!",
          "zh": "违反 CEI（重入攻击！）：`balances[msg.sender] = 0` 必须在 `.call` 之前执行（并加 `nonReentrant`）！"
        },
        {
          "hu": "A `uint256` túl nagy",
          "en": "`uint256` is too big",
          "zh": "`uint256` 太大"
        },
        {
          "hu": "Nincs hiba",
          "en": "No bug",
          "zh": "没有漏洞"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A fogadó szerződés `receive()` függvénye újra meghívhatja a `withdraw()`-t, amíg az egyenleg még nem 0!",
        "en": "The callee's `receive()` can re-enter `withdraw()` repeatedly while balance is still non-zero!",
        "zh": "恶意接收方的 `receive()` 可在余额清零前循环重入掏空合约！"
      }
    },
    {
      "title": {
        "hu": "EVM Security Aréna #2: `tx.origin` Auth",
        "en": "EVM Security Arena #2: `tx.origin` Auth",
        "zh": "EVM 安全竞技场 #2：`tx.origin` 鉴权漏洞"
      },
      "scenario": {
        "hu": "Hogyan támadható meg ez az admin függvény?",
        "en": "How can an attacker exploit this admin check?",
        "zh": "攻击者如何利用这条管理员校验？"
      },
      "code": "require(tx.origin == owner, \"not owner\");",
      "options": [
        {
          "hu": "Adathalász szerződéssel, amelyet `owner` meghív — cseréld `msg.sender == owner`-re!",
          "en": "Phishing contract tricked into being called by `owner` — replace with `msg.sender == owner`!",
          "zh": "诱导 `owner` 调用钓鱼合约转发请求——必须改为 `msg.sender == owner`！"
        },
        {
          "hu": "Nem támadható",
          "en": "Unbreakable",
          "zh": "无法攻破"
        },
        {
          "hu": "Csak túl sok gáz",
          "en": "Only costs gas",
          "zh": "只是费 Gas"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Soha ne használj `tx.origin`-t jogosultság-ellenőrzésre!",
        "en": "Never authorize via `tx.origin`!",
        "zh": "绝不用 `tx.origin` 做权限认证！"
      }
    },
    {
      "title": {
        "hu": "EVM Security Aréna #3: `ecrecover` nulla cím",
        "en": "EVM Security Arena #3: `ecrecover` Zero Address",
        "zh": "EVM 安全竞技场 #3：`ecrecover` 零地址"
      },
      "scenario": {
        "hu": "Mi történik, ha `authorizedSigner` még nincs beállítva (`address(0)`), és hibás aláírás érkezik?",
        "en": "What happens if `authorizedSigner` is unset (`address(0)`) and an invalid signature is submitted?",
        "zh": "若 `authorizedSigner` 未设置（`address(0)`）且传入非法签名会发生什么？"
      },
      "code": "require(ecrecover(hash, v, r, s) == authorizedSigner);",
      "options": [
        {
          "hu": "Az `ecrecover` `address(0)`-t ad, ami megegyezik `address(0)`-val — ellenőrizz `signer != address(0)`-t vagy használj `ECDSA.recover`-t!",
          "en": "`ecrecover` returns `address(0)` matching unset `authorizedSigner` — use `ECDSA.recover` and check `!= address(0)`!",
          "zh": "`ecrecover` 返回 `address(0)` 竟通过校验——必须用 `ECDSA.recover` 并校验非零！"
        },
        {
          "hu": "Automatikusan revertel",
          "en": "Reverts automatically",
          "zh": "自动回滚"
        },
        {
          "hu": "Nincs gond",
          "en": "Safe",
          "zh": "安全"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az OpenZeppelin `ECDSA.recover` revertel `address(0)` és magas `s` malleability esetén is.",
        "en": "OpenZeppelin `ECDSA.recover` reverts on invalid signatures and malleability.",
        "zh": "OpenZeppelin `ECDSA.recover` 自动拦截零地址与签名延展性。"
      }
    },
    {
      "title": {
        "hu": "EVM Security Aréna #4: Elavult Orákulum",
        "en": "EVM Security Arena #4: Stale Oracle",
        "zh": "EVM 安全竞技场 #4：陈旧预言机"
      },
      "scenario": {
        "hu": "A `WeatherOracle` nem ellenőrzi az `updatedAt`-t. Mi a kockázat?",
        "en": "A consumer reads `readings[id].tempC` without checking `isOnline` or `updatedAt`. What fails?",
        "zh": "调用方读取 `readings[id].tempC` 却不校验 `isOnline` 与 `updatedAt`，有何风险？"
      },
      "code": "int32 t = oracle.readings(id).tempC;",
      "options": [
        {
          "hu": "Üres/offline állomást `0°C`-nak hisz, vagy több napos elavult adat alapján számol el!",
          "en": "Treats unset/offline stations as `0°C` or settles payouts using days-old stale readings!",
          "zh": "会把离线站误当 `0°C`，或依据数天前的过期数据错误结算！"
        },
        {
          "hu": "Gyorsabb a kód",
          "en": "Faster code",
          "zh": "代码更快"
        },
        {
          "hu": "Semmi gond",
          "en": "No issue",
          "zh": "没问题"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Mindig ellenőrizd `isOnline` ÉS `block.timestamp - updatedAt <= MAX_AGE`!",
        "en": "Always check BOTH `isOnline` AND `block.timestamp - updatedAt <= MAX_AGE`!",
        "zh": "务必同时校验 `isOnline` 与 `MAX_AGE` 新鲜度！"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: Kincstári kulcs-védelem",
        "en": "Agent Router #1: Protecting Agent Treasury",
        "zh": "智能体路由 #1：保护智能体金库"
      },
      "scenario": {
        "hu": "Egy autonóm ágens napi 0.2 ETH erejéig fizethet orákulum-frissítésért, de a kincstárban 50 ETH van. Mi a helyes architektúra?",
        "en": "An agent needs 0.2 ETH/day for oracle ops while the treasury holds 50 ETH. Best architecture?",
        "zh": "智能体每天只需 0.2 ETH，而主金库存有 50 ETH，最佳架构是什么？"
      },
      "options": [
        {
          "hu": "On-chain `AgentVault.sol` (0.2 ETH `dailyCap` + célcím/szelektor allowlist + Guardian `pause()`)",
          "en": "On-chain `AgentVault.sol` with 0.2 ETH `dailyCap`, target/selector allowlist, and guardian `pause()`",
          "zh": "链上 `AgentVault.sol`：0.2 ETH 日限额 + 目标/选择器白名单 + 守护暂停开关"
        },
        {
          "hu": "Add oda az 50 ETH privát kulcsát a promptban",
          "en": "Give the 50 ETH root private key to the agent",
          "zh": "直接给主金库私钥"
        },
        {
          "hu": "Csak Python `if amount < 0.2`",
          "en": "Off-chain Python `if amount < 0.2` only",
          "zh": "仅在链下 Python 写 `if`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az on-chain kényszerítés még teljes szerver-kompromittálás esetén is megvédi a 49.8 ETH-t.",
        "en": "On-chain enforcement protects 49.8 ETH even if the off-chain host is compromised.",
        "zh": "即使链下服务器失陷，链上约束仍守住 49.8 ETH。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Hamis pozitív AI audit",
        "en": "Agent Router #2: Noisy AI Audit Findings",
        "zh": "智能体路由 #2：过滤 AI 审计误报"
      },
      "scenario": {
        "hu": "Az LLM auditor 25 potenciális hibát jelentett, de a csapat nem tudja, melyik valós. Hogyan automatizálod a szűrést?",
        "en": "An LLM auditor outputs 25 suspected bugs. How do you filter real exploits automatically?",
        "zh": "大模型审计输出 25 条疑似漏洞，如何自动筛选真实漏洞？"
      },
      "options": [
        {
          "hu": "Kötelezd az ágenst futtatható Foundry PoC teszt írására — csak a `forge test`-tel igazolt találat lép tovább",
          "en": "Require an executable Foundry PoC test for each claim — promote only findings proven by `forge test`",
          "zh": "要求每条漏洞都编写 Foundry PoC，仅放行经 `forge test` 实证复现的真漏洞"
        },
        {
          "hu": "Töröld mind a 25-öt",
          "en": "Ignore all 25",
          "zh": "全部忽略"
        },
        {
          "hu": "Deployolj audit nélkül",
          "en": "Deploy without auditing",
          "zh": "跳过审计直接上线"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A futtatható PoC kiküszöböli a hallucinált audit-riportokat.",
        "en": "Executable PoCs eliminate hallucinated audit noise.",
        "zh": "可执行 PoC 彻底消除幻觉审计噪音。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: DeFi MEV védelem",
        "en": "Agent Router #3: Preventing MEV Sandwich",
        "zh": "智能体路由 #3：防御 MEV 夹子"
      },
      "scenario": {
        "hu": "Az ágens token-váltásai 4%-ot veszítenek MEV botok miatt. Mi a 3 lépéses védelem?",
        "en": "An agent's on-chain swaps keep losing 4% to MEV bots. What 3-part fix stops it?",
        "zh": "智能体链上兑换屡遭 MEV 夹子损失 4%，哪三步可根治？"
      },
      "options": [
        {
          "hu": "Szigorú `amountOutMin` (slippage cap) + rövid `deadline` + privát RPC (Flashbots Protect)",
          "en": "Strict `amountOutMin` slippage cap + short `deadline` + private RPC (Flashbots Protect)",
          "zh": "严格 `amountOutMin` 滑点上限 + 短 `deadline` + 私有 RPC（Flashbots Protect）"
        },
        {
          "hu": "`amountOutMin = 0`",
          "en": "`amountOutMin = 0`",
          "zh": "`amountOutMin = 0`"
        },
        {
          "hu": "Nagyobb gázlimit",
          "en": "Higher gas limit",
          "zh": "调高 Gas Limit"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A 3 fék együtt kizárja a publikus mempool sandwich támadást.",
        "en": "Together they close the public mempool sandwich vector.",
        "zh": "三管齐下彻底封堵公共内存池夹子攻击。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP Lab #1: Kulcs-szétválasztás",
        "en": "MCP Lab #1: Keyless Read & Simulate",
        "zh": "MCP 实验 #1：无私钥读取与仿真"
      },
      "question": {
        "hu": "Mely eszközöket biztonságos kitenni egy Web3 MCP szerveren nyers kulcs nélkül?",
        "en": "Which tools are safe to expose on a keyless Web3 MCP server?",
        "zh": "无私钥 Web3 MCP 服务器安全暴露哪些工具？"
      },
      "code": "// Web3 MCP toolset",
      "options": [
        {
          "hu": "`evm_read_contract`, `evm_decode_abi`, `evm_simulate_tx` (`eth_call` / Anvil fork)",
          "en": "`evm_read_contract`, `evm_decode_abi`, and `evm_simulate_tx` (`eth_call` / Anvil fork)",
          "zh": "`evm_read_contract`、`evm_decode_abi` 与 `evm_simulate_tx`（`eth_call` / Anvil 分叉）"
        },
        {
          "hu": "`export_private_key`",
          "en": "`export_private_key`",
          "zh": "`export_private_key`"
        },
        {
          "hu": "`unlimited_send_eth`",
          "en": "`unlimited_send_eth`",
          "zh": "`unlimited_send_eth`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Olvasás és szimuláció 0 kockázatú; írást csak policy-védett `AgentVault` + session kulcs végezhet.",
        "en": "Read/simulate is zero-risk; writes require policy-bounded `AgentVault` + session keys.",
        "zh": "读与预演零风险，写操作必须走策略受限的 `AgentVault` 与会话密钥。"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #2: `AgentVault` szelektor szűrés",
        "en": "MCP Lab #2: Selector Allowlist",
        "zh": "MCP 实验 #2：选择器白名单"
      },
      "question": {
        "hu": "Hogyan nyeri ki Solidity-ban a 4 bájtos függvény-szelektort `bytes calldata data`-ból?",
        "en": "How do you extract the 4-byte function selector from `bytes calldata data` in Solidity?",
        "zh": "如何在 Solidity 中从 `bytes calldata data` 提取 4 字节函数选择器？"
      },
      "code": "require(data.length >= 4);\nbytes4 sig = ???;",
      "options": [
        {
          "hu": "`bytes4(data[:4])`",
          "en": "`bytes4(data[:4])`",
          "zh": "`bytes4(data[:4])`"
        },
        {
          "hu": "`bytes4(data[4:])`",
          "en": "`bytes4(data[4:])`",
          "zh": "`bytes4(data[4:])`"
        },
        {
          "hu": "`keccak256(data)`",
          "en": "`keccak256(data)`",
          "zh": "`keccak256(data)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A calldata első 4 bájtja mindig a függvény-szignatúra `keccak256` első 4 bájtja!",
        "en": "The first 4 bytes of calldata are always the function selector!",
        "zh": "Calldata 的前 4 个字节恒为函数选择器！"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #3: Verifikációs kapu",
        "en": "MCP Lab #3: Verification Command",
        "zh": "MCP 实验 #3：合约验证命令"
      },
      "question": {
        "hu": "Melyik paranccsal ellenőriz minden okosszerződés-módosítást az AGENTS.md szabály?",
        "en": "Which command verifies every smart-contract edit in `AGENTS.md`?",
        "zh": "`AGENTS.md` 规定每次合约修改后必须运行哪条验证命令？"
      },
      "code": "# AGENTS.md verify hook",
      "options": [
        {
          "hu": "`forge build && forge test -vvv`",
          "en": "`forge build && forge test -vvv`",
          "zh": "`forge build && forge test -vvv`"
        },
        {
          "hu": "`cat src/WeatherOracle.sol`",
          "en": "`cat src/WeatherOracle.sol`",
          "zh": "`cat src/WeatherOracle.sol`"
        },
        {
          "hu": "`rm -rf out/`",
          "en": "`rm -rf out/`",
          "zh": "`rm -rf out/`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Gyors fordítás + teljes unit/fuzz/invariant futtatás részletes EVM nyomkövetéssel.",
        "en": "Fast compilation plus full unit/fuzz/invariant tests with EVM traces.",
        "zh": "快速编译叠加单测/模糊/不变量测试及完整 EVM 追踪。"
      }
    }
  ]
};
