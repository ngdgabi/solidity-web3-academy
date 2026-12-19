window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "pragma-contract",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "SPDX, Solidity 0.8 `pragma` és első szerződés",
      "en": "SPDX, Solidity 0.8 `pragma` & First Contract",
      "zh": "SPDX、Solidity 0.8 `pragma` 与首个合约"
    },
    "summary": {
      "hu": "Indíts minden szerződést SPDX licenccel, rögzített 0.8.x fordítóval és beépített túlcsordulás-védelemmel.",
      "en": "Start every contract with an SPDX header and Solidity 0.8.x built-in checked arithmetic.",
      "zh": "每个合约均以 SPDX 声明与内置溢出检查的 Solidity 0.8.x 开头。"
    },
    "agenticNote": {
      "hu": "Éles szerződésekben rögzíts pontos `pragma solidity 0.8.28;` verziót, hogy az ágens-build és a blokklánc-verifikáció bitre egyezzen!",
      "en": "Pin an exact `pragma solidity 0.8.28;` for production contracts so agent builds match Etherscan byte-for-byte!",
      "zh": "生产合约建议锁定精确版本 `pragma solidity 0.8.28;`，确保智能体编译与链上校验字节级一致！"
    },
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.28;\n\ncontract HelloOracle {\n    string public constant VERSION = \"1.0.0\";\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "solc",
            "v": "0.8.28 checked math"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Solidity 0.8+ alapból visszagörget (revert) egész szám túl- vagy alulcsorduláskor.",
          "en": "Solidity 0.8+ automatically reverts on integer overflow/underflow.",
          "zh": "Solidity 0.8+ 默认在整数上下溢出时自动回滚（revert）。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "gas",
            "v": "constant = 0 SLOAD"
          }
        ],
        "out": [
          "forge build -> HelloOracle compiled cleanly"
        ],
        "explain": {
          "hu": "A `constant` érték a bájtkódba kerül, így 0 storage slotot foglal!",
          "en": "`constant` values embed in bytecode, consuming zero storage slots!",
          "zh": "`constant` 常量直接编入字节码，占用 0 个存储槽！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért mérföldkő a Solidity `0.8.0+` a korábbi verziókhoz képest?",
        "en": "What critical safety feature became built-in starting in Solidity `0.8.0`?",
        "zh": "Solidity `0.8.0` 起内置了哪项关键安全特性？"
      },
      "opts": [
        {
          "hu": "Beépített aritmetikai túlcsordulás/alulcsordulás ellenőrzés (SafeMath nélkül)",
          "en": "Built-in checked arithmetic reverting on overflow/underflow without SafeMath",
          "zh": "内置算术上下溢出检查，无需额外 SafeMath 即可自动回滚"
        },
        {
          "hu": "Ingyenes gázdíj",
          "en": "Zero gas fees",
          "zh": "零 Gas 费"
        },
        {
          "hu": "Automatikus JavaScript fordítás",
          "en": "Compiles to JavaScript",
          "zh": "编译为 JavaScript"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Csak bizonyítottan biztonságos ciklus-számlálókhoz használj `unchecked { ++i; }` blokkot.",
        "en": "Only use `unchecked { ++i; }` where overflow is mathematically impossible.",
        "zh": "仅在数学上绝无溢出可能的循环自增处使用 `unchecked`。"
      }
    }
  },
  {
    "id": "value-types-zero",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Értéktípusok és az EVM 'alapértelmezett 0' csapda",
      "en": "Value Types & the EVM Default-Zero Trap",
      "zh": "值类型与 EVM 默认零值陷阱"
    },
    "summary": {
      "hu": "Az EVM-ben minden nem inicializált storage slot `0` — ezért KÖTELEZŐ a külön `bool isOnline` jelző a `0°C` megkülönböztetéséhez!",
      "en": "In the EVM every uninitialized slot reads as `0` — so an explicit `bool isOnline` flag is MANDATORY to distinguish offline from `0°C`!",
      "zh": "在 EVM 中未初始化的存储槽默认读出 `0`——必须配显式 `bool isOnline` 才能区分离线与 `0°C`！"
    },
    "agenticNote": {
      "hu": "A legtöbb on-chain orákulum-hiba abból fakad, hogy az üres storage `0`-ját valós árnak vagy hőmérsékletnek hiszik!",
      "en": "Mistaking uninitialized storage `0` for a real reading is a classic smart-contract oracle bug!",
      "zh": "将未初始化的存储零值误当真实读数是链上预言机的经典高危漏洞！"
    },
    "code": "struct Reading {\n    int256 tempC;\n    bool isOnline;\n}\n// Uninitialized EVM storage: Reading(0, false) -> OFFLINE\n// Freezing reading:          Reading(0, true)  -> 0 C ONLINE",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "tempC",
            "v": "int256 (signed)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Negatív hőmérséklethez (`-7°C`) előjeles `int256` szükséges (`uint256` alulcsordulna!).",
          "en": "Signed `int256` supports sub-zero temperatures like `-7°C`.",
          "zh": "有符号 `int256` 支持零下温度（如 `-7°C`）。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "isOnline",
            "v": "bool guard"
          }
        ],
        "out": [
          "EVM default: (0, false)=offline | Live zero: (0, true)=0C"
        ],
        "explain": {
          "hu": "Az explicit `bool isOnline` 100%-osan elkülöníti a nem létező rekordot a `0°C` méréstől!",
          "en": "Explicit `bool isOnline` cleanly separates absent storage from a real `0°C` reading!",
          "zh": "显式 `bool isOnline` 彻底区分未写入槽位与真实 `0°C`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért NEM elég `mapping(bytes32 => int256) temps` az offline szenzorok jelzésére az EVM-ben?",
        "en": "Why is `mapping(bytes32 => int256) temps` insufficient to detect offline sensors on the EVM?",
        "zh": "为什么在 EVM 中仅用 `mapping(bytes32 => int256) temps` 无法判断传感器是否离线？"
      },
      "opts": [
        {
          "hu": "Mert minden nem létező mapping kulcs alapból `0`-t ad vissza, megkülönböztethetetlenné téve a `0°C`-tól!",
          "en": "Because every unset mapping key returns `0`, making absent stations indistinguishable from `0°C`!",
          "zh": "因为所有未写入的 mapping 键都默认返回 `0`，与真实 `0°C` 无法区分！"
        },
        {
          "hu": "Mert az EVM nem ismeri a `mapping`-ot",
          "en": "EVM has no mappings",
          "zh": "EVM 不支持 mapping"
        },
        {
          "hu": "Mert az `int256` csak pozitív lehet",
          "en": "`int256` is unsigned",
          "zh": "`int256` 只能为正"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig tárolj explicit `bool isOnline` / `exists` mezőt vagy nem-nulla timestampet (`updatedAt > 0`).",
        "en": "Always store an explicit `bool isOnline` flag (or non-zero `updatedAt > 0`).",
        "zh": "务必配合显式 `bool isOnline` 标志或非零时间戳 `updatedAt > 0`。"
      }
    }
  },
  {
    "id": "storage-memory-calldata",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`storage`, `memory` és `calldata` adathelyek",
      "en": "`storage`, `memory` & `calldata` Locations",
      "zh": "`storage`、`memory` 与 `calldata` 数据位置"
    },
    "summary": {
      "hu": "Használj olcsó, csak olvasható `calldata`-t `external` függvények tömb/sztring paramétereinél, és kerüld a felesleges `SSTORE`-t!",
      "en": "Use read-only `calldata` for `external` array/string inputs and minimize expensive `SSTORE` writes!",
      "zh": "`external` 函数的数组/字符串参数优先用只读 `calldata`，并尽量减少昂贵的 `SSTORE` 写操作！"
    },
    "agenticNote": {
      "hu": "Egy `SSTORE` (20 000 gáz) ~6 600-szor drágább, mint egy `MLOAD` (3 gáz) — a gáz-optimalizáló ágens előbb ezeket keresi.",
      "en": "One cold `SSTORE` (20,000 gas) costs ~6,600x an `MLOAD` — gas auditors check data locations first.",
      "zh": "一次冷 `SSTORE`（20,000 Gas）比 `MLOAD` 贵约 6600 倍——Gas 审计智能体首查数据位置。"
    },
    "code": "function sumTemps(int256[] calldata xs) external pure returns (int256 total) {\n    uint256 len = xs.length;\n    for (uint256 i; i < len; ) {\n        total += xs[i];\n        unchecked { ++i; }\n    }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "location",
            "v": "calldata (0 copy)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `calldata` közvetlenül a tranzakció bemenetéből olvas, nem másol `memory`-ba!",
          "en": "`calldata` reads directly from tx input without copying into `memory`!",
          "zh": "`calldata` 直接读取交易入参，省去拷贝到 `memory` 的开销！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "loop",
            "v": "unchecked ++i"
          }
        ],
        "out": [
          "sumTemps([0, -4]) -> -4 (saved ~40% gas)"
        ],
        "explain": {
          "hu": "`i < len` miatt `++i` bizonyítottan nem csordulhat túl, így `unchecked` biztonságosan spórol gázt.",
          "en": "Since `i < len`, `++i` cannot overflow, making `unchecked` provably safe.",
          "zh": "因 `i < len` 保证不溢出，`unchecked { ++i; }` 安全省 Gas。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik adathely a legolcsóbb gázban `external` függvény nem-módosított tömb bemenetéhez?",
        "en": "Which data location is cheapest for read-only array parameters on an `external` function?",
        "zh": "`external` 函数的只读数组参数使用哪个数据位置最省 Gas？"
      },
      "opts": [
        {
          "hu": "`calldata`",
          "en": "`calldata`",
          "zh": "`calldata`"
        },
        {
          "hu": "`storage`",
          "en": "`storage`",
          "zh": "`storage`"
        },
        {
          "hu": "`memory`",
          "en": "`memory`",
          "zh": "`memory`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`calldata` elkerüli a memóriába másolást és az `MSTORE` költséget.",
        "en": "`calldata` avoids allocating and copying bytes into `memory`.",
        "zh": "`calldata` 避免内存扩容与逐字拷贝。"
      }
    }
  },
  {
    "id": "custom-errors",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Egyedi hibák (`error`) vs `require` sztringek",
      "en": "Custom `error`s vs `require` Strings",
      "zh": "自定义错误（`error`）对比 `require` 字符串"
    },
    "summary": {
      "hu": "Használj típusozott `error StationOffline(bytes32 id);` és `revert` utasítást a drága sztringek helyett!",
      "en": "Replace expensive revert strings with typed `error StationOffline(bytes32 id);` custom errors!",
      "zh": "用强类型 `error StationOffline(bytes32 id);` 替代昂贵的字符串报错！"
    },
    "agenticNote": {
      "hu": "A 4 bájtos error selector olcsóbb deploykor és futáskor is, és a Web3 ágens ABI-ből gépileg dekódolja a paramétereket!",
      "en": "4-byte custom error selectors cut bytecode/gas AND decode cleanly into typed agent errors via ABI!",
      "zh": "4 字节错误选择器既省部署与运行 Gas，又便于 Web3 智能体通过 ABI 精准解码！"
    },
    "code": "error StationOffline(bytes32 id);\nerror OutOfBounds(int256 tempC);\n\nfunction checkTemp(bytes32 id, int256 t, bool online) external pure {\n    if (!online) revert StationOffline(id);\n    if (t < -90 || t > 60) revert OutOfBounds(t);\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "selector",
            "v": "4 bytes ABI"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `StationOffline(bytes32)` csak 4 bájtos szelektor + paraméter, nem 64 bájtos szöveg.",
          "en": "Custom errors encode as a 4-byte selector plus typed args instead of long strings.",
          "zh": "自定义错误仅编码 4 字节选择器加类型化参数。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "revert",
            "v": "StationOffline"
          }
        ],
        "out": [
          "revert StationOffline(0x6c616b65...)"
        ],
        "explain": {
          "hu": "Foundry-ban `vm.expectRevert(abi.encodeWithSelector(StationOffline.selector, id))`-del tesztelhető!",
          "en": "Tested cleanly in Foundry with `vm.expectRevert(abi.encodeWithSelector(...))`!",
          "zh": "在 Foundry 中可用 `vm.expectRevert(abi.encodeWithSelector(...))` 精确断言！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért részesítik előnyben a Solidity 0.8.4+ `error` típusokat a `require(cond, \"long string\")` helyett?",
        "en": "Why prefer Solidity 0.8.4+ custom `error` types over `require(cond, \"long string\")`?",
        "zh": "为什么 Solidity 0.8.4+ 推荐使用自定义 `error` 而非 `require(..., \"长字符串\")`？"
      },
      "opts": [
        {
          "hu": "Kisebb bájtkód, alacsonyabb gázdíj ÉS típusozott, gépileg dekódolható hibaparaméterek",
          "en": "Smaller bytecode, lower gas, AND typed ABI-decodable diagnostic parameters",
          "zh": "字节码更小、Gas 更低，且支持 ABI 类型化解码诊断参数"
        },
        {
          "hu": "Nem görgeti vissza a tranzakciót",
          "en": "Does not revert transactions",
          "zh": "不会回滚交易"
        },
        {
          "hu": "Csak tesztben működik",
          "en": "Works only in tests",
          "zh": "仅限测试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden modern Solidity 0.8.28 és Foundry projekt custom errorokra épül.",
        "en": "Custom errors are standard across modern Solidity 0.8.28 codebases.",
        "zh": "自定义错误是现代 Solidity 0.8.28 项目的统一标准。"
      }
    }
  },
  {
    "id": "events-indexed",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Események (`event`, `indexed`) és On-Chain Naplózás",
      "en": "Events (`event`, `indexed`) & Off-Chain Indexing",
      "zh": "事件日志（`event`、`indexed`）与链下索引"
    },
    "summary": {
      "hu": "Bocsáss ki `indexed` mezős eseményeket minden állapotváltozáskor, hogy indexerek és ágensek olcsón figyelhessék a láncot!",
      "en": "Emit `indexed` events on every state mutation so indexers and AI agents track chain state cheaply!",
      "zh": "每次状态变更都触发带 `indexed` 的事件，供索引器与智能体低成本监听！"
    },
    "agenticNote": {
      "hu": "Egy esemény legfeljebb 3 `indexed` topic-kal rendelkezhet, így 10x olcsóbb a storage-nál és villámgyorsan szűrhető `eth_getLogs`-szal.",
      "en": "Up to 3 `indexed` topics enable fast `eth_getLogs` filtering at a fraction of storage gas.",
      "zh": "最多支持 3 个 `indexed` 主题，便于 `eth_getLogs` 秒级过滤且比存储便宜一个数量级。"
    },
    "code": "event ReadingUpdated(bytes32 indexed stationId, int256 tempC, bool isOnline);\n\nfunction record(bytes32 id, int256 tempC, bool isOnline) external {\n    emit ReadingUpdated(id, tempC, isOnline);\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "topics",
            "v": "sig + stationId"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`stationId` indexelt topic, így egy adott állomás teljes története 1 RPC hívással lekérhető.",
          "en": "Indexing `stationId` lets clients filter one station's entire history in one RPC call.",
          "zh": "索引 `stationId` 后单次 RPC 即可筛选指定站点全部历史。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "log",
            "v": "LOG2 opcode"
          }
        ],
        "out": [
          "emit ReadingUpdated(stationId='hill', tempC=0, isOnline=true)"
        ],
        "explain": {
          "hu": "Az on-chain esemény rögzíti mind `tempC=0`, mind `isOnline=true` értékét.",
          "en": "On-chain log captures both `tempC=0` and `isOnline=true` immutably.",
          "zh": "链上事件不可篡改地记录 `tempC=0` 与 `isOnline=true`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Legfeljebb hány `indexed` paraméter lehet egy normál Solidity `event`-ben?",
        "en": "What is the maximum number of `indexed` parameters in a Solidity `event`?",
        "zh": "一个普通 Solidity `event` 最多允许几个 `indexed` 参数？"
      },
      "opts": [
        {
          "hu": "3 (a 4. topic maga az esemény-szignatúra hash-e)",
          "en": "3 (topic 0 is the event signature hash, leaving 3 indexed topics)",
          "zh": "3 个（第 0 主题为事件签名哈希，剩余 3 个索引槽）"
        },
        {
          "hu": "1",
          "en": "1",
          "zh": "1"
        },
        {
          "hu": "Korlátlan",
          "en": "Unlimited",
          "zh": "无限制"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az EVM `LOG4` opcode legfeljebb 4 topicot támogat (1 szignatúra + 3 indexed mező).",
        "en": "EVM `LOG4` supports at most 4 topics (signature + 3 indexed args).",
        "zh": "EVM `LOG4` 最多支持 4 个主题（签名加 3 个索引参数）。"
      }
    }
  },
  {
    "id": "modifiers-access",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`msg.sender`, `immutable` és Szerepkör-alapú Hozzáférés",
      "en": "`msg.sender`, `immutable` & Access Control",
      "zh": "`msg.sender`、`immutable` 与访问控制"
    },
    "summary": {
      "hu": "Védd a kritikus író függvényeket `onlyOwner` / `AccessControl` kapuval, és tárold az admin címet `immutable`-ben!",
      "en": "Protect privileged writes with `onlyOwner` / RBAC and store fixed addresses as `immutable` to save gas!",
      "zh": "用 `onlyOwner`/RBAC 保护特权写操作，并以 `immutable` 存储固定地址节省 Gas！"
    },
    "agenticNote": {
      "hu": "Soha ne használj `tx.origin`-t jogosultság-ellenőrzésre — phishingszerződésen át triviálisan kijátszható! Mindig `msg.sender`!",
      "en": "Never authenticate with `tx.origin` — phishing contracts exploit it trivially! Always check `msg.sender`!",
      "zh": "绝不用 `tx.origin` 鉴权（极易遭钓鱼合约攻击），始终校验 `msg.sender`！"
    },
    "code": "error Unauthorized();\naddress public immutable OWNER;\nconstructor() { OWNER = msg.sender; }\nmodifier onlyOwner() {\n    if (msg.sender != OWNER) revert Unauthorized();\n    _;\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "OWNER",
            "v": "immutable (bytecode)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `immutable` a konstruktorban állítódik be egyszer, olvasása 0 `SLOAD` gáz!",
          "en": "`immutable` sets once in the constructor and reads with zero `SLOAD` gas!",
          "zh": "`immutable` 在构造函数一次性赋值，读取零 `SLOAD` Gas！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "guard",
            "v": "msg.sender == OWNER"
          }
        ],
        "out": [
          "Modifier onlyOwner verified msg.sender cleanly"
        ],
        "explain": {
          "hu": "A `_;` helyére illesztődik be a védett függvény törzse.",
          "en": "`_;` executes the guarded function body only after passing the check.",
          "zh": "仅校验通过后才在 `_;` 处执行被保护的函数体。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért tilos `tx.origin == OWNER` ellenőrzést használni `msg.sender == OWNER` helyett?",
        "en": "Why must you NEVER use `tx.origin == OWNER` for authorization?",
        "zh": "为什么严禁使用 `tx.origin == OWNER` 进行权限校验？"
      },
      "opts": [
        {
          "hu": "Ha a tulajdonos meghív egy rosszindulatú köztes szerződést, az továbbhívhat a miénkre `tx.origin == OWNER`-rel!",
          "en": "If the owner interacts with a malicious contract, it can call your contract while `tx.origin` stays OWNER!",
          "zh": "若管理员调用恶意合约，恶意合约转发调用时 `tx.origin` 仍为管理员从而绕过鉴权！"
        },
        {
          "hu": "Túl sok gázt fogyaszt",
          "en": "Too much gas",
          "zh": "太费 Gas"
        },
        {
          "hu": "Nem létezik a Solidity-ban",
          "en": "Doesn't exist",
          "zh": "不存在"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `tx.origin` adathalász támadás az egyik legismertebb EVM biztonsági klasszikus.",
        "en": "`tx.origin` phishing is one of the classic EVM smart-contract vulnerabilities.",
        "zh": "`tx.origin` 钓鱼攻击是最经典的 EVM 智能合约漏洞之一。"
      }
    }
  },
  {
    "id": "payable-transfers",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "ETH fogadás (`payable`, `receive`) és biztonságos küldés (`.call`)",
      "en": "Handling ETH (`payable`) & Safe Transfers (`.call`)",
      "zh": "ETH 收款（`payable`）与安全转账（`.call`）"
    },
    "summary": {
      "hu": "Kerüld az elavult `.transfer()` / `.send()` 2300-gáz limitet — használj `(bool ok, ) = to.call{value: amt}(\"\")` + CEI védelmet!",
      "en": "Avoid deprecated `.transfer()` / `.send()` 2300-gas stipends — use `.call{value: amt}(\"\")` with CEI!",
      "zh": "弃用 2300 Gas 限制的 `.transfer()`/`.send()`，改用 `.call{value: amt}(\"\")` 搭配 CEI 模式！"
    },
    "agenticNote": {
      "hu": "Multisig pénztárcák (Safe) és okos-számlák (ERC-4337) több mint 2300 gázt igényelnek ETH fogadáskor — `.transfer()` eltörné őket!",
      "en": "Safe multisigs and ERC-4337 smart wallets need >2300 gas on receive — `.transfer()` breaks them!",
      "zh": "Safe 多签与 ERC-4337 合约钱包收款超过 2300 Gas，`.transfer()` 会导致转账永久失败！"
    },
    "code": "error TransferFailed();\nfunction sendEth(address to, uint256 amt) internal {\n    (bool ok, ) = to.call{value: amt}(\"\");\n    if (!ok) revert TransferFailed();\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "call",
            "v": "forwards gas"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.call{value: amt}(\"\")` működik EOA-val és Safe/ERC-4337 szerződés-pénztárcákkal is.",
          "en": "`.call{value: amt}(\"\")` works with EOAs, Safe multisigs, and ERC-4337 wallets.",
          "zh": "`.call{value: amt}(\"\")` 同时兼容 EOA、Safe 多签与智能合约钱包。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "checked",
            "v": "if (!ok) revert"
          }
        ],
        "out": [
          "ETH sent safely with checked return boolean"
        ],
        "explain": {
          "hu": "A visszatérési `ok` ellenőrzése KÖTELEZŐ — kezeletlen `.call` csendes pénzvesztést okozna!",
          "en": "Checking `ok` is mandatory — ignoring `.call` return status causes silent failures!",
          "zh": "必须检查返回值 `ok`，忽略失败会导致静默账目错乱！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért javasolják az `.call{value: amount}(\"\")` használatát `.transfer()` helyett (CEI mellett)?",
        "en": "Why is `.call{value: amount}(\"\")` (with CEI) recommended over `.transfer()`?",
        "zh": "为什么推荐配合 CEI 使用 `.call{value: amount}(\"\")` 而非 `.transfer()`？"
      },
      "opts": [
        {
          "hu": "A `.transfer()` fix 2300 gázja eltöri a proxy és multisig pénztárcákat, míg `.call` + CEI biztonságos és jövőálló",
          "en": "`.transfer()`'s fixed 2300 gas breaks multisig/smart wallets; `.call` + CEI is safe and future-proof",
          "zh": "`.transfer()` 写死 2300 Gas 会破坏多签与合约钱包，`.call` 搭配 CEI 安全且前向兼容"
        },
        {
          "hu": "A `.call` sosem dob hibát",
          "en": "`.call` never fails",
          "zh": "`.call` 从不失败"
        },
        {
          "hu": "A `.call` 0 gázba kerül",
          "en": "`.call` costs 0 gas",
          "zh": "`.call` 零 Gas"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig frissítsd a saját storage állapotot a `.call` ELŐTT (Checks-Effects-Interactions)!",
        "en": "Always update state BEFORE `.call` (Checks-Effects-Interactions)!",
        "zh": "务必在 `.call` 之前先更新自身状态（Checks-Effects-Interactions）！"
      }
    }
  },
  {
    "id": "abi-encoding",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`abi.encode` vs `abi.encodePacked` hash-ütközés",
      "en": "`abi.encode` vs `abi.encodePacked` Collisions",
      "zh": "`abi.encode` 与 `abi.encodePacked` 哈希碰撞风险"
    },
    "summary": {
      "hu": "Két dinamikus típusnál (`string`, `bytes`) SOHA ne használj `keccak256(abi.encodePacked(a, b))`-t — válassz `abi.encode`-ot!",
      "en": "NEVER hash multiple dynamic types with `abi.encodePacked(a, b)` — use `abi.encode(a, b)` to prevent collisions!",
      "zh": "对多个动态类型做哈希时绝不用 `abi.encodePacked(a, b)`——用 `abi.encode(a, b)` 防止碰撞！"
    },
    "agenticNote": {
      "hu": "`abi.encodePacked(\"ab\", \"c\") == abi.encodePacked(\"a\", \"bc\")` — aláírás-hitelesítésnél ez kritikus jogosultság-megkerülés!",
      "en": "`abi.encodePacked(\"ab\", \"c\") == abi.encodePacked(\"a\", \"bc\")` enables signature replay/forgery!",
      "zh": "`abi.encodePacked(\"ab\", \"c\")` 与 `(\"a\", \"bc\")` 字节完全相同，可引发签名伪造漏洞！"
    },
    "code": "// SAFE: length-prefixed unambiguous encoding\nbytes32 h1 = keccak256(abi.encode(\"ab\", \"c\"));\nbytes32 h2 = keccak256(abi.encode(\"a\", \"bc\"));\n// assert(h1 != h2) -> true!",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "encode",
            "v": "32-byte padded + length"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `abi.encode` beleírja a hosszt és eltolást, így minden pár egyedi hash-t kap.",
          "en": "`abi.encode` encodes explicit offsets and lengths so distinct pairs never collide.",
          "zh": "`abi.encode` 包含明确偏移与长度，彻底消除不同输入的哈希碰撞。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "collision",
            "v": "0% (h1 != h2)"
          }
        ],
        "out": [
          "h1 != h2 verified: zero hash collision"
        ],
        "explain": {
          "hu": "Biztonságos Merkle-levelekhez, aláírásokhoz és domain-elválasztóhoz.",
          "en": "Safe for signatures, Merkle leaves, and commit-reveal hashes.",
          "zh": "安全适用于签名摘要、Merkle 叶子与承诺揭示。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes a `keccak256(abi.encodePacked(userA, userB))` dinamikus sztringekkel?",
        "en": "Why is `keccak256(abi.encodePacked(strA, strB))` dangerous with two dynamic strings?",
        "zh": "对两个动态字符串做 `keccak256(abi.encodePacked(strA, strB))` 有何隐患？"
      },
      "opts": [
        {
          "hu": "Hash-ütközés léphet fel (`\"ab\"+\"c\"` és `\"a\"+\"bc\"` azonos bájtokat ad)",
          "en": "Hash collision: `(\"ab\", \"c\")` and `(\"a\", \"bc\")` produce identical bytes and hashes",
          "zh": "不同输入（如 `\"ab\"+\"c\"` 与 `\"a\"+\"bc\"`）拼接后字节相同导致哈希碰撞"
        },
        {
          "hu": "Nem fordul le 0.8-ban",
          "en": "Won't compile in 0.8",
          "zh": "0.8 无法编译"
        },
        {
          "hu": "Túl nagy a hash mérete",
          "en": "Hash is too large",
          "zh": "哈希太长"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig `abi.encode`-ot használj, ha egynél több dinamikus típus szerepel a hash-ben.",
        "en": "Always use `abi.encode` whenever hashing more than one dynamic type.",
        "zh": "只要哈希包含多个动态类型，一律使用 `abi.encode`。"
      }
    }
  },
  {
    "id": "foundry-setup",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Foundry (`foundry.toml`, `forge build`, `forge test`)",
      "en": "Foundry Workflow (`foundry.toml` & `forge test`)",
      "zh": "Foundry 工程流（`foundry.toml` 与 `forge test`）"
    },
    "summary": {
      "hu": "Írj Solidity nyelvű teszteket milliszekundumos futással `forge test -vvv`-vel és konfiguráld a fordítót `foundry.toml`-ban!",
      "en": "Write ultra-fast Solidity unit tests with `forge test -vvv` and pin compiler settings in `foundry.toml`!",
      "zh": "用 Solidity 编写毫秒级单元测试，并在 `foundry.toml` 固定编译器参数！"
    },
    "agenticNote": {
      "hu": "A `forge build && forge test -vvv` a leggyorsabb, legtisztább determinisztikus verifikációs kapu Web3 ágenseknek.",
      "en": "`forge build && forge test -vvv` is the fastest deterministic verification gate for Web3 agents.",
      "zh": "`forge build && forge test -vvv` 是 Web3 智能体最快最纯净的确定性校验门禁。"
    },
    "code": "# foundry.toml\n[profile.default]\nsolc_version = \"0.8.28\"\noptimizer = true\noptimizer_runs = 200\nfuzz = { runs = 1000 }",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "solc",
            "v": "0.8.28 pinned"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Rögzített fordítóverzió minden fejlesztőnél és CI runnernél.",
          "en": "Pins exact compiler version across local and CI runs.",
          "zh": "在本地与 CI 中锁定完全一致的编译器版本。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "fuzz",
            "v": "1000 runs"
          }
        ],
        "out": [
          "forge test -vvv -> 18 passed, 0 failed (14ms)"
        ],
        "explain": {
          "hu": "Beépített fuzzer 1 000 véletlen bemenettel tesztel minden fuzz függvényt másodpercek alatt!",
          "en": "Built-in fuzzer runs 1,000 randomized cases per fuzz test in milliseconds!",
          "zh": "内置模糊测试器毫秒级跑完 1000 组随机边界输入！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik parancs fordítja le a szerződéseket és mutatja a részletes hívás-nyomkövetést (trace) a tesztekhez?",
        "en": "Which command compiles contracts and displays detailed execution traces for tests?",
        "zh": "哪条命令用于编译合约并展示测试的详细调用追踪？"
      },
      "opts": [
        {
          "hu": "`forge build && forge test -vvv`",
          "en": "`forge build && forge test -vvv`",
          "zh": "`forge build && forge test -vvv`"
        },
        {
          "hu": "`npm install web3`",
          "en": "`npm install web3`",
          "zh": "`npm install web3`"
        },
        {
          "hu": "`git init`",
          "en": "`git init`",
          "zh": "`git init`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `-vvv` kiírja a sikertelen tesztek teljes belső EVM call trace-ét, amit az önjavító ágens közvetlenül elemezhet!",
        "en": "`-vvv` prints full EVM call traces on failure so repair agents diagnose bugs immediately!",
        "zh": "`-vvv` 打印失败用例的完整 EVM 调用栈，方便自愈智能体精准诊断！"
      }
    }
  },
  {
    "id": "foundry-cheatcodes",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Foundry Cheatcode-ok (`vm.prank`, `vm.expectRevert`, `vm.warp`)",
      "en": "Foundry Cheatcodes (`vm.prank`, `vm.expectRevert`, `vm.warp`)",
      "zh": "Foundry 作弊码（`vm.prank`、`vm.expectRevert`、`vm.warp`）"
    },
    "summary": {
      "hu": "Szimulálj más hívót (`vm.prank`), jövőbeli időt (`vm.warp`) és ellenőrizz pontos revert hibákat (`vm.expectRevert`)!",
      "en": "Impersonate callers (`vm.prank`), advance timestamps (`vm.warp`), and assert exact reverts (`vm.expectRevert`)!",
      "zh": "用 `vm.prank` 模拟调用者、`vm.warp` 推进区块时间、`vm.expectRevert` 断言精确回滚！"
    },
    "agenticNote": {
      "hu": "A cheatcode-okkal 100%-ban tesztelhető a jogosultság-elutasítás, orákulum elavulás és visszatámadás.",
      "en": "Cheatcodes make access-control denial, stale-oracle checks, and reentrancy 100% testable.",
      "zh": "作弊码让权限拒绝、预言机过期与重入攻击均可 100% 单元测试。"
    },
    "code": "function testNonOwnerReverts() public {\n    vm.prank(address(0xBEEF));\n    vm.expectRevert(Unauthorized.selector);\n    oracle.updateReading(\"hill\", 0, true);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "msg.sender",
            "v": "0xBEEF (next call)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`vm.prank` a következő egyetlen külső hívásra átállítja `msg.sender`-t.",
          "en": "`vm.prank` spoofs `msg.sender` for the very next external call.",
          "zh": "`vm.prank` 将紧接着的一次外部调用伪装为 `0xBEEF`。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "expect",
            "v": "Unauthorized()"
          }
        ],
        "out": [
          "[PASS] testNonOwnerReverts() (gas: 11240)"
        ],
        "explain": {
          "hu": "`vm.expectRevert(Unauthorized.selector)` igazolja a pontos egyedi hibát, nem csak bármilyen revertet!",
          "en": "`vm.expectRevert(Unauthorized.selector)` verifies the exact custom error, not just any revert!",
          "zh": "精确校验抛出 `Unauthorized`，而非宽泛地匹配任意回滚！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `vm.expectRevert(Unauthorized.selector)`, mint az üres `vm.expectRevert()`?",
        "en": "Why is `vm.expectRevert(Unauthorized.selector)` better than bare `vm.expectRevert()`?",
        "zh": "为什么 `vm.expectRevert(Unauthorized.selector)` 比无参 `vm.expectRevert()` 更好？"
      },
      "opts": [
        {
          "hu": "Garantálja, hogy pontosan a várt jogosultsági hiba történt, nem egy véletlen out-of-gas vagy overflow!",
          "en": "Guarantees the exact expected error reverted rather than an accidental overflow or panic!",
          "zh": "确保回滚原因正是预期的权限错误，而非意外溢出或 Panic！"
        },
        {
          "hu": "Gyorsabb a hálózat",
          "en": "Faster network",
          "zh": "网速更快"
        },
        {
          "hu": "Kihagyja a tesztet",
          "en": "Skips the test",
          "zh": "跳过测试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Specifikus revert-tesztek megakadályozzák a hamis pozitív biztonsági teszteket.",
        "en": "Specific revert assertions prevent false-positive security tests.",
        "zh": "精确回滚断言可防止安全测试出现假阳性。"
      }
    }
  },
  {
    "id": "storage-packing",
    "num": 11,
    "track": "evm",
    "tier": "free",
    "title": {
      "hu": "EVM 32-bájtos Storage Slotok és Struct Packing",
      "en": "EVM 32-Byte Storage Slots & Struct Packing",
      "zh": "EVM 32 字节存储槽与结构体紧凑打包"
    },
    "summary": {
      "hu": "Pakolj kisebb mezőket (`int32`, `uint64`, `bool`) egyetlen 32-bájtos slotba, 66%-kal csökkentve a tárolási gázt!",
      "en": "Pack smaller fields (`int32`, `uint64`, `bool`) into one 32-byte slot to slash storage gas by 66%!",
      "zh": "将较小字段（`int32`、`uint64`、`bool`）紧凑打包进单个 32 字节槽，省下 66% 存储 Gas！"
    },
    "agenticNote": {
      "hu": "Egyetlen `Reading` slot (`int32 tempC`, `uint64 updatedAt`, `bool isOnline` = 13 bájt) 1 `SSTORE`-ral frissül 3 helyett!",
      "en": "Packing `int32 tempC`, `uint64 updatedAt`, `bool isOnline` fits in 1 slot (1 `SSTORE` instead of 3)!",
      "zh": "打包后 `Reading` 仅占 13 字节，单次 `SSTORE` 即可完成写入！"
    },
    "code": "struct PackedReading {\n    int32 tempC;       // 4 bytes\n    uint64 updatedAt;  // 8 bytes\n    bool isOnline;     // 1 byte -> ALL fit in 1 single 32-byte slot!\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "slot0",
            "v": "4+8+1 = 13 / 32 bytes"
          }
        ],
        "out": [],
        "explain": {
          "hu": "4 + 8 + 1 = 13 bájt <= 32 bájt: mindhárom mező egyetlen slotban lakik!",
          "en": "4 + 8 + 1 = 13 bytes <= 32 bytes: all three fields share slot 0!",
          "zh": "4+8+1=13 字节 <= 32 字节，全部挤进第 0 号槽！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "savings",
            "v": "-40,000 gas/write"
          }
        ],
        "out": [
          "forge inspect PackedReading storage-layout -> 1 slot"
        ],
        "explain": {
          "hu": "`forge inspect Contract storage-layout` pontosan megmutatja a slot-kiosztást!",
          "en": "`forge inspect Contract storage-layout` verifies exact slot offsets!",
          "zh": "运行 `forge inspect Contract storage-layout` 可精确核验槽位布局！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hány 32-bájtos EVM storage slotot foglal el `struct S { uint128 a; uint256 b; uint128 c; }` a rossz sorrend miatt?",
        "en": "How many 32-byte storage slots does `struct S { uint128 a; uint256 b; uint128 c; }` consume?",
        "zh": "由于顺序不当，`struct S { uint128 a; uint256 b; uint128 c; }` 占用几个 32 字节存储槽？"
      },
      "opts": [
        {
          "hu": "3 slotot (míg `{ uint128 a; uint128 c; uint256 b; }` csak 2 slotot foglalna!)",
          "en": "3 slots (whereas reordering `{ uint128 a; uint128 c; uint256 b; }` packs into 2 slots!)",
          "zh": "3 个槽（重排为 `{ uint128 a; uint128 c; uint256 b; }` 仅需 2 个槽！）"
        },
        {
          "hu": "1 slotot",
          "en": "1 slot",
          "zh": "1 个槽"
        },
        {
          "hu": "0 slotot",
          "en": "0 slots",
          "zh": "0 个槽"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A szomszédos kis típusok pakolódnak össze — a közéjük tett `uint256` széttöri a pakolást!",
        "en": "Adjacent smaller types pack together; placing `uint256` between them wastes a full slot!",
        "zh": "相邻小类型才会合并打包，中间夹 `uint256` 会浪费整槽！"
      }
    }
  },
  {
    "id": "erc20-safe",
    "num": 12,
    "track": "evm",
    "tier": "free",
    "title": {
      "hu": "ERC-20 tokenek és `SafeERC20` (USDT csapda)",
      "en": "ERC-20 Tokens & `SafeERC20` Wrapper",
      "zh": "ERC-20 代币与 `SafeERC20` 防护"
    },
    "summary": {
      "hu": "Soha ne feltételezd, hogy minden ERC-20 `transfer()` visszaad `bool`-t — használj `SafeERC20.safeTransfer`-t!",
      "en": "Never assume every ERC-20 `transfer()` returns `bool` — wrap calls with OpenZeppelin `SafeERC20`!",
      "zh": "切勿假设所有 ERC-20 `transfer()` 都返回 `bool`——一律使用 `SafeERC20`！"
    },
    "agenticNote": {
      "hu": "A főhálózati USDT nem ad vissza booleant — `SafeERC20` nélkül az ágens treasury szerződése megakadna rajta!",
      "en": "Mainnet USDT omits the return boolean — without `SafeERC20`, agent vaults revert on USDT!",
      "zh": "主网 USDT 不返回布尔值，缺少 `SafeERC20` 会导致智能体金库转账直接回滚！"
    },
    "code": "using SafeERC20 for IERC20;\n\nfunction payout(IERC20 token, address to, uint256 amt) external onlyOwner {\n    token.safeTransfer(to, amt);\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "lib",
            "v": "OpenZeppelin SafeERC20"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Alacsony szintű `.call`-lal kezeli mind a szabványos, mind a non-standard (USDT) tokeneket.",
          "en": "Handles both compliant ERC-20s and non-standard return-less tokens like USDT.",
          "zh": "底层兼容标准 ERC-20 与 USDT 等无返回值代币。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "transfer",
            "v": "safeTransfer"
          }
        ],
        "out": [
          "safeTransfer succeeded on standard & USDT-style tokens"
        ],
        "explain": {
          "hu": "Sikertelen átutalásnál garantáltan visszagörget.",
          "en": "Reverts reliably on any failed transfer.",
          "zh": "转账失败时确保回滚。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért bukik el egy naiv `IERC20(usdt).transfer(to, amt)` hívás Ethereum főhálózaton?",
        "en": "Why does naive `IERC20(usdt).transfer(to, amt)` revert on Ethereum mainnet?",
        "zh": "为什么在以太坊主网直接调用 `IERC20(usdt).transfer(to, amt)` 会回滚？"
      },
      "opts": [
        {
          "hu": "Mert az USDT nem ad vissza `bool` értéket, és a Solidity ABI-dekóder hibával elszáll — `SafeERC20` megoldja",
          "en": "USDT returns no `bool` data, causing Solidity's ABI decoder to revert — `SafeERC20` handles it",
          "zh": "USDT 未返回 `bool`，导致 Solidity ABI 解码失败——使用 `SafeERC20` 即可解决"
        },
        {
          "hu": "Az USDT ingyenes",
          "en": "USDT is free",
          "zh": "USDT 免费"
        },
        {
          "hu": "Nincs `transfer` függvénye",
          "en": "Has no `transfer`",
          "zh": "没有 `transfer`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj `safeTransfer`, `safeTransferFrom` és `forceApprove` hívásokat minden DeFi/Web3 szerződésben.",
        "en": "Always use `safeTransfer`, `safeTransferFrom`, and `forceApprove`.",
        "zh": "DeFi/Web3 合约一律使用 `safeTransfer`、`safeTransferFrom` 与 `forceApprove`。"
      }
    }
  },
  {
    "id": "eip712-signatures",
    "num": 13,
    "track": "evm",
    "tier": "free",
    "title": {
      "hu": "EIP-712 Strukturált Aláírások & Replay Védelem",
      "en": "EIP-712 Typed Signatures & Replay Defense",
      "zh": "EIP-712 结构化签名与防重放"
    },
    "summary": {
      "hu": "Hitelesíts off-chain orákulum-jelentéseket és ágens-szándékokat `chainid`, szerződéscím, `nonce` és `deadline` mezőkkel!",
      "en": "Verify off-chain oracle updates and agent intents with `chainid`, contract address, `nonce`, and `deadline`!",
      "zh": "在链下签名中绑定 `chainid`、合约地址、`nonce` 与 `deadline` 防御重放！"
    },
    "agenticNote": {
      "hu": "Domain separator (`chainid` + `address(this)`) nélkül egy testnet aláírás visszajátszható lenne főhálózaton!",
      "en": "Without a domain separator (`chainid` + `address(this)`), a testnet signature could replay on mainnet!",
      "zh": "缺少域分隔符（`chainid` + `address(this)`）会导致测试网签名被拿到主网重放！"
    },
    "code": "bytes32 public constant READING_TYPEHASH =\n    keccak256(\"SignedReading(bytes32 id,int32 tempC,bool isOnline,uint256 nonce,uint256 deadline)\");\n// Verify: block.timestamp <= deadline && nonces[signer]++ == nonce && ecrecover == signer",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "fields",
            "v": "nonce + deadline"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `nonce` az ismétlés ellen, a `deadline` a hetekig tartogatott elavult aláírás ellen véd.",
          "en": "`nonce` blocks duplicates; `deadline` expires stale signatures cleanly.",
          "zh": "`nonce` 防重复提交，`deadline` 防止陈旧签名被延后利用。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "ecrecover",
            "v": "signer != address(0)"
          }
        ],
        "out": [
          "EIP-712 signature verified (chainId=1, nonce=7, not expired)"
        ],
        "explain": {
          "hu": "FONTOS: mindig ellenőrizd `signer != address(0)`, mert hibás aláírásnál `ecrecover` `address(0)`-t ad!",
          "en": "CRITICAL: always check `signer != address(0)` because `ecrecover` returns `address(0)` on invalid signatures!",
          "zh": "关键：必须校验 `signer != address(0)`，因为非法签名会使 `ecrecover` 返回零地址！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza az EVM `ecrecover` precompile érvénytelen aláírás esetén?",
        "en": "What does EVM `ecrecover` return on a malformed/invalid signature?",
        "zh": "遇到非法签名时 EVM `ecrecover` 返回什么？"
      },
      "opts": [
        {
          "hu": "`address(0)` (NEM revertel! Ezért kell `ECDSA.recover` vagy explicit `!= address(0)` check)",
          "en": "`address(0)` (it does NOT revert — use OpenZeppelin `ECDSA.recover` or check `!= address(0)`)",
          "zh": "`address(0)`（不会自动回滚，务必用 OpenZeppelin `ECDSA.recover` 或显式校验非零）"
        },
        {
          "hu": "Automatikusan visszagörget",
          "en": "Reverts automatically",
          "zh": "自动回滚"
        },
        {
          "hu": "`msg.sender`-t",
          "en": "`msg.sender`",
          "zh": "`msg.sender`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használd az OpenZeppelin `ECDSA.recover`-t, amely a signature malleability (magas `s`) ellen is véd!",
        "en": "Use OpenZeppelin `ECDSA.recover`, which also guards against signature malleability (high `s`)!",
        "zh": "使用 OpenZeppelin `ECDSA.recover` 还可同时防御签名延展性攻击！"
      }
    }
  },
  {
    "id": "erc4626-vaults",
    "num": 14,
    "track": "evm",
    "tier": "free",
    "title": {
      "hu": "ERC-4626 Tokenizált Vaultok & Kerekítési Irány",
      "en": "ERC-4626 Vaults & Rounding Against the User",
      "zh": "ERC-4626 金库标准与舍入方向安全"
    },
    "summary": {
      "hu": "Tartsd be a DeFi arany szabályát: befizetéskor/kivétkor a kerekítés mindig a Vault javára történjen (1 wei ne szivároghasson ki)!",
      "en": "Follow DeFi's golden rounding rule: round shares/assets in favor of the vault so attackers cannot drain wei!",
      "zh": "遵循 DeFi 舍入铁律：存提款舍入始终偏向金库，杜绝逐笔套利掏空！"
    },
    "agenticNote": {
      "hu": "Az ERC-4626 egységes interfészt ad az AI pénzügyi ágenseknek hozam- és kincstár-kezeléshez.",
      "en": "ERC-4626 gives autonomous treasury agents one standard interface across DeFi yield vaults.",
      "zh": "ERC-4626 为自主资金智能体提供跨协议统一的 DeFi 金库接口。"
    },
    "code": "// Deposit -> round shares DOWN (user gets <= fair shares)\n// Mint    -> round assets UP   (user pays >= fair assets)\nfunction previewDeposit(uint256 assets, uint256 totalAssets, uint256 totalSupply) external pure returns (uint256) {\n    return (assets * (totalSupply + 1)) / (totalAssets + 1); // virtual offset inflation defense!\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "rounding",
            "v": "favors vault"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Solidity egész osztás lefelé kerekít — ez `deposit`-nál a Vault javára dolgozik.",
          "en": "Integer division rounds down, favoring the vault on `deposit`.",
          "zh": "整数除法向下取整，在 `deposit` 时天然保护金库。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "defense",
            "v": "+1 virtual shares"
          }
        ],
        "out": [
          "Virtual offset defends against first-depositor inflation attack"
        ],
        "explain": {
          "hu": "A virtuális offset (`+1`) megakadályozza az első befizető inflációs támadását!",
          "en": "Virtual offset (`+1`) mitigates the classic first-depositor share inflation exploit!",
          "zh": "虚拟偏移（`+1`）有效缓解经典的首次存款份额膨胀攻击！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik irányba kell kerekíteni a kibocsátott részesedéseket (`shares`) egy ERC-4626 `deposit` során?",
        "en": "Which direction should an ERC-4626 vault round minted `shares` on `deposit`?",
        "zh": "ERC-4626 金库在 `deposit` 铸造 `shares` 时应向哪个方向舍入？"
      },
      "opts": [
        {
          "hu": "Lefelé (a Vault javára), nehogy kerekítéssel ingyen tokent lehessen kivenni",
          "en": "Round DOWN (in favor of the vault) so repeated deposits/withdrawals cannot leak funds",
          "zh": "向下舍入（偏向金库），防止反复存提套利抽干资金"
        },
        {
          "hu": "Felfelé",
          "en": "Round UP",
          "zh": "向上舍入"
        },
        {
          "hu": "Véletlenszerűen",
          "en": "Randomly",
          "zh": "随机舍入"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Befizetésnél kevesebb share (lefelé), kivételnél több share égetése (felfelé) védi a Vault invariánsát.",
        "en": "Mint fewer shares (down), burn more shares (up) — core DeFi invariant.",
        "zh": "铸造向下取整、销毁向上取整是核心 DeFi 安全不变量。"
      }
    }
  },
  {
    "id": "proxies-uups",
    "num": 15,
    "track": "evm",
    "tier": "free",
    "title": {
      "hu": "Delegatecall, UUPS Proxyk és Storage Ütközés",
      "en": "`delegatecall`, UUPS Proxies & Storage Collisions",
      "zh": "`delegatecall`、UUPS 代理与存储槽冲突"
    },
    "summary": {
      "hu": "Értsd meg a `delegatecall` kontextus-megosztását, az ERC-7201 névtér-tárolást és a `_disableInitializers()` védelmet!",
      "en": "Master `delegatecall` context sharing, ERC-7201 namespaced storage, and `_disableInitializers()`!",
      "zh": "掌握 `delegatecall` 上下文、ERC-7201 命名空间存储与 `_disableInitializers()` 保护！"
    },
    "agenticNote": {
      "hu": "Ha elfelejted a `_disableInitializers()`-t az implementációs szerződés konstruktorában, bárki átveheti felette az uralmat!",
      "en": "Forgetting `_disableInitializers()` in an implementation constructor lets attackers seize it directly!",
      "zh": "若在实现合约构造函数中忘记 `_disableInitializers()`，攻击者可直接初始化并接管它！"
    },
    "code": "// Implementation contract constructor:\nconstructor() {\n    _disableInitializers();\n}\n// Upgrade rule: NEVER reorder or delete existing storage variables!",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "impl",
            "v": "locked against takeover"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Megakadályozza, hogy bárki közvetlenül meghívja az `initialize()`-t az implementáción.",
          "en": "Prevents direct `initialize()` takeover of the logic contract.",
          "zh": "防止攻击者直接对逻辑合约调用 `initialize()`。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "storage",
            "v": "append-only / ERC-7201"
          }
        ],
        "out": [
          "Upgrade layout verified: 0 storage slot collisions"
        ],
        "explain": {
          "hu": "Frissítésnél csak a végére fűzz új változót, vagy használj ERC-7201 névtér-slotokat!",
          "en": "Append new variables only or isolate layouts with ERC-7201 namespaced slots!",
          "zh": "升级仅允许末尾追加变量，或采用 ERC-7201 命名空间槽隔离！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy proxy frissítésnél megcseréled két storage változó sorrendjét az új implementációban?",
        "en": "What happens if you reorder two existing storage variables during a proxy upgrade?",
        "zh": "在代理合约升级时交换两个已有状态变量的声明顺序会发生什么？"
      },
      "opts": [
        {
          "hu": "Storage-slot ütközés lép fel: az új szerződés rossz adatot olvas ki és megkorrumpálja a lánc-állapotot!",
          "en": "Storage slot collision: the upgraded logic reads/overwrites the wrong slots and corrupts state!",
          "zh": "引发存储槽冲突，新逻辑错读错写槽位并彻底破坏链上状态！"
        },
        {
          "hu": "A Solidity automatikusan átmásolja",
          "en": "Solidity migrates them automatically",
          "zh": "Solidity 会自动迁移"
        },
        {
          "hu": "Semmi",
          "en": "Nothing",
          "zh": "没影响"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig futtass storage-layout összehasonlítást (`forge inspect`) proxy frissítés előtt!",
        "en": "Always diff `forge inspect ... storage-layout` before every proxy upgrade!",
        "zh": "每次代理升级前必须比对 `forge inspect ... storage-layout`！"
      }
    }
  },
  {
    "id": "merkle-allowlists",
    "num": 16,
    "track": "evm",
    "tier": "free",
    "title": {
      "hu": "Merkle-fa Allowlistek (O(log N) bizonyítás)",
      "en": "Merkle Tree Allowlists (O(log N) Proofs)",
      "zh": "Merkle 树白名单（O(log N) 链上验证）"
    },
    "summary": {
      "hu": "Tárolj 100 000 engedélyezett címet vagy ágenst egyetlen 32-bájtos `bytes32 merkleRoot` gyökérben!",
      "en": "Store 100,000 allowlisted addresses or agents in a single 32-byte `bytes32 merkleRoot`!",
      "zh": "用单个 32 字节 `bytes32 merkleRoot` 在链上验证十万级白名单！"
    },
    "agenticNote": {
      "hu": "Kettős hashelés (`keccak256(bytes.concat(keccak256(abi.encode(addr, cap))))`) megelőzi a second-preimage támadást!",
      "en": "Double-hashing leaves prevents Merkle second-preimage attacks against intermediate nodes!",
      "zh": "对叶子节点做双重哈希可彻底防御 Merkle 二次原像攻击！"
    },
    "code": "bytes32 public merkleRoot;\nfunction leafOf(address agent, uint256 maxWei) public pure returns (bytes32) {\n    return keccak256(bytes.concat(keccak256(abi.encode(agent, maxWei))));\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "storage",
            "v": "1 slot for 100k items"
          }
        ],
        "out": [],
        "explain": {
          "hu": "1etlen storage slot, filléres deploy gáz.",
          "en": "Just one 32-byte storage slot regardless of allowlist size.",
          "zh": "无论白名单多大，链上仅占 1 个 32 字节槽。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "leaf",
            "v": "double keccak256"
          }
        ],
        "out": [
          "Merkle proof verified in 14 hops (O(log N) gas)"
        ],
        "explain": {
          "hu": "A kettős hash + `abi.encode` kizárja a belső csomópontok levélként való hamisítását.",
          "en": "Double hashing plus `abi.encode` prevents forging internal nodes as leaves.",
          "zh": "双重哈希加 `abi.encode` 杜绝将中间节点伪造为叶子。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes dupla `keccak256`-ot használni a Merkle-leveleken (pl. OpenZeppelin `MerkleProof`)?",
        "en": "Why double-hash Merkle leaves in Solidity allowlists?",
        "zh": "为什么 Solidity 白名单推荐对 Merkle 叶子节点做双重哈希？"
      },
      "opts": [
        {
          "hu": "Megakadályozza a second-preimage támadást, ahol egy 64 bájtos belső csomópontot levélként fogadna el a szerződés",
          "en": "Prevents second-preimage attacks where a 64-byte internal pair is passed as a leaf",
          "zh": "防止攻击者把 64 字节内部节点当作叶子提交的二次原像攻击"
        },
        {
          "hu": "Rövidíti a bizonyítást",
          "en": "Shortens proofs",
          "zh": "缩短证明长度"
        },
        {
          "hu": "Törli a gyökeret",
          "en": "Deletes the root",
          "zh": "删除根哈希"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A 32 bájtos belső hash sosem egyezhet meg egy 64 bájtos pár-hash bemenetével.",
        "en": "Separating 32-byte leaf hashes from 64-byte pair hashes closes the preimage vector.",
        "zh": "将 32 字节叶哈希与 64 字节父哈希域隔离即可彻底封堵该漏洞。"
      }
    }
  },
  {
    "id": "oracle-freshness",
    "num": 17,
    "track": "evm",
    "tier": "free",
    "title": {
      "hu": "Orákulum Biztonság: Elavulás (`heartbeat`) és Circuit Breaker",
      "en": "Oracle Security: Staleness (`heartbeat`) & Circuit Breakers",
      "zh": "预言机安全：过期校验（`heartbeat`）与熔断器"
    },
    "summary": {
      "hu": "Ellenőrizd minden orákulum olvasásnál a frissességet (`block.timestamp - updatedAt <= MAX_AGE`) és a határértékeket!",
      "en": "Validate `block.timestamp - updatedAt <= MAX_AGE` and physical bounds on every oracle read!",
      "zh": "每次读取预言机数据都必须校验新鲜度（`MAX_AGE`）与合理数值边界！"
    },
    "agenticNote": {
      "hu": "Elavult orákulum-adat az egyik leggyakoribb többmilliós DeFi exploit oka — ágenseknél is kötelező a frissességi kapu.",
      "en": "Stale oracle reads cause multi-million DeFi exploits — enforce freshness bounds in every oracle consumer.",
      "zh": "陈旧预言机读数是数百万美元 DeFi 漏洞的常见根因，务必加新鲜度门禁。"
    },
    "code": "error StaleReading(uint256 age);\nuint256 public constant MAX_AGE = 1 hours;\n\nfunction assertFresh(uint64 updatedAt) internal view {\n    uint256 age = block.timestamp - updatedAt;\n    if (age > MAX_AGE) revert StaleReading(age);\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "age",
            "v": "now - updatedAt"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Solidity 0.8 checked math automatikusan elkapja a jövőbeli `updatedAt` alulcsordulást is.",
          "en": "Solidity 0.8 checked math also catches bogus future `updatedAt` timestamps.",
          "zh": "Solidity 0.8 检查算术还能捕获非法未来时间戳下溢。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "guard",
            "v": "<= 1 hour"
          }
        ],
        "out": [
          "Oracle freshness verified (age=42s <= 3600s)"
        ],
        "explain": {
          "hu": "1 óránál régebbi mérés automatikusan visszagörget `StaleReading`-gel.",
          "en": "Readings older than 1 hour revert cleanly with `StaleReading`.",
          "zh": "超过 1 小时的陈旧读数自动以 `StaleReading` 回滚。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mely 3 dolgot kötelező ellenőrizni egy on-chain ár- vagy szenzor-orákulum kiolvasásakor?",
        "en": "Which 3 checks are essential when consuming an on-chain oracle reading?",
        "zh": "读取链上预言机数据时必须执行哪 3 项校验？"
      },
      "opts": [
        {
          "hu": "Online/létezés (`isOnline`), frissesség (`block.timestamp - updatedAt <= MAX_AGE`) és ésszerű tartomány",
          "en": "Presence (`isOnline`), freshness (`block.timestamp - updatedAt <= MAX_AGE`), and sanity bounds",
          "zh": "在线存在性（`isOnline`）、数据新鲜度（`MAX_AGE`）与合理数值边界"
        },
        {
          "hu": "Csak azt, hogy `!= 0`",
          "en": "Only `!= 0`",
          "zh": "只查 `!= 0`"
        },
        {
          "hu": "Semmit, a blokklánc mindig friss",
          "en": "Nothing, chains are always fresh",
          "zh": "不用查，链上永远最新"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ne feledd: a hőmérséklet LEHET `0°C` — ezért az `isOnline` + `updatedAt` ellenőrzés kell, nem `!= 0`!",
        "en": "Remember: temperature CAN be `0°C` — check `isOnline` + `updatedAt`, never `tempC != 0`!",
        "zh": "切记温度可以为 `0°C`——应校验 `isOnline` 与 `updatedAt`，绝不能用 `tempC != 0`！"
      }
    }
  },
  {
    "id": "gas-snapshots",
    "num": 18,
    "track": "evm",
    "tier": "free",
    "title": {
      "hu": "Gáz-profilozás (`forge snapshot`) és regressziós kapu",
      "en": "Gas Profiling (`forge snapshot`) & Regression Gates",
      "zh": "Gas 基准快照（`forge snapshot`）与回归门禁"
    },
    "summary": {
      "hu": "Mérd minden függvény gázköltségét `forge snapshot --diff`-fel, hogy az optimalizáló ágens mérhetően csökkentse a költséget.",
      "en": "Track exact function gas usage with `forge snapshot --diff` so optimization PRs prove real savings.",
      "zh": "用 `forge snapshot --diff` 精确追踪每个函数 Gas 消耗，量化验证优化收益。"
    },
    "agenticNote": {
      "hu": "A `forge snapshot --check` CI-ben megállítja a véletlen gáz-regressziókat is.",
      "en": "`forge snapshot --check` catches accidental gas regressions automatically in CI.",
      "zh": "`forge snapshot --check` 在 CI 中自动阻断意外 Gas 回归。"
    },
    "code": "# Run and compare gas snapshots:\n# forge snapshot\n# forge snapshot --diff .gas-snapshot\n// testUpdateReading() (gas: 28410) -> -19200 gas after struct packing!",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "baseline",
            "v": ".gas-snapshot"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Rögzíti az összes tesztfüggvény pontos gázfogyasztását.",
          "en": "Records baseline gas for every Foundry test.",
          "zh": "记录每个 Foundry 测试的基线 Gas 消耗。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "delta",
            "v": "-19,200 gas"
          }
        ],
        "out": [
          "testUpdateReading(): 47610 -> 28410 (-40.3% gas)"
        ],
        "explain": {
          "hu": "A struct packing azonnal látható a gáz-diffben.",
          "en": "Struct packing savings appear immediately in `--diff`.",
          "zh": "结构体紧凑打包的节省效果立竿见影。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mire való a `forge snapshot --diff` parancs?",
        "en": "What does `forge snapshot --diff` measure?",
        "zh": "`forge snapshot --diff` 的作用是什么？"
      },
      "opts": [
        {
          "hu": "Összehasonlítja az aktuális teszt-gázfogyasztást a mentett `.gas-snapshot` bázissal",
          "en": "Compares current test gas usage against the committed `.gas-snapshot` baseline",
          "zh": "将当前测试 Gas 消耗与已提交的 `.gas-snapshot` 基线逐项对比"
        },
        {
          "hu": "Képernyőképet készít",
          "en": "Takes a screenshot",
          "zh": "截屏"
        },
        {
          "hu": "ETH-et utal",
          "en": "Transfers ETH",
          "zh": "转账 ETH"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mérhető gáz-teljesítmény minden PR-ben.",
        "en": "Enables objective gas regression reviews on every PR.",
        "zh": "让每次 PR 的 Gas 变更都有据可查。"
      }
    }
  },
  {
    "id": "cei-reentrancy",
    "num": 19,
    "track": "security",
    "tier": "free",
    "title": {
      "hu": "CEI minta & Reentrancy (Visszatámadás) védelem",
      "en": "CEI Pattern & Reentrancy Defense",
      "zh": "CEI 模式与重入攻击防御"
    },
    "summary": {
      "hu": "Mindig Checks -> Effects -> Interactions sorrendben írj, és egészítsd ki `nonReentrant` (transient `tstore`!) őrrel!",
      "en": "Always code Checks -> Effects -> Interactions and pair with a transient-storage `nonReentrant` guard!",
      "zh": "始终严格遵循 Checks -> Effects -> Interactions 顺序，并叠加瞬态存储 `nonReentrant` 锁！"
    },
    "agenticNote": {
      "hu": "A visszatámadás (The DAO, Curve) a Web3 legdrágább hiba-osztálya — az auditor ágens minden külső `.call`-nál ellenőrzi a CEI-t!",
      "en": "Reentrancy is Web3's costliest exploit class — audit agents verify CEI around every external call!",
      "zh": "重入攻击是 Web3 损失最惨重的漏洞类别——审计智能体对每处外部调用必查 CEI！"
    },
    "code": "mapping(address => uint256) public balances;\nbool private locked;\nmodifier nonReentrant() { require(!locked); locked = true; _; locked = false; }\n\nfunction withdraw() external nonReentrant {\n    uint256 amt = balances[msg.sender];     // 1. Check\n    if (amt == 0) revert ZeroBalance();\n    balances[msg.sender] = 0;               // 2. Effect BEFORE external call!\n    (bool ok, ) = msg.sender.call{value: amt}(\"\"); // 3. Interaction\n    if (!ok) revert TransferFailed();\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "step1",
            "v": "Check amt > 0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Előbb ellenőrizzük a feltételeket és elmentjük `amt`-t lokális változóba.",
          "en": "Check preconditions and cache `amt` in memory first.",
          "zh": "先做前置检查并将余额缓存在局部变量。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "step2",
            "v": "Effect: balance=0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az állapot frissítése (Effect) MEGELŐZI a külső `.call`-t!",
          "en": "State mutation (Effect) happens strictly BEFORE external `.call`!",
          "zh": "状态清零（Effect）严格先于外部 `.call`！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "step3",
            "v": "Interaction safe"
          }
        ],
        "out": [
          "Reentrancy attack test -> REVERTED safely (0 ETH drained)"
        ],
        "explain": {
          "hu": "Még ha a fogadó szerződés vissza is hív, az egyenlege már 0 ÉS a `nonReentrant` is blokkolja!",
          "en": "Even if the callee re-enters, balance is already 0 AND `nonReentrant` blocks it!",
          "zh": "即使恶意合约回调重入，余额已清零且 `nonReentrant` 再次拦截！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a CEI rövidítés a Solidity biztonsági tervezésben?",
        "en": "What does the CEI security pattern stand for in Solidity?",
        "zh": "Solidity 安全设计中的 CEI 模式指什么？"
      },
      "opts": [
        {
          "hu": "Checks (ellenőrzés) -> Effects (saját állapot módosítása) -> Interactions (külső hívások)",
          "en": "Checks -> Effects (state updates) -> Interactions (external calls)",
          "zh": "Checks（检查）-> Effects（更新自身状态）-> Interactions（外部调用）"
        },
        {
          "hu": "Compile -> Execute -> Ignore",
          "en": "Compile -> Execute -> Ignore",
          "zh": "编译 -> 执行 -> 忽略"
        },
        {
          "hu": "Call -> Encrypt -> Index",
          "en": "Call -> Encrypt -> Index",
          "zh": "调用 -> 加密 -> 索引"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Cancun (EIP-1153) óta a `ReentrancyGuardTransient` `TSTORE`/`TLOAD`-dal mindössze ~100 gázba kerül!",
        "en": "Since Cancun (EIP-1153), transient `TSTORE` reentrancy guards cost only ~100 gas!",
        "zh": "Cancun 升级（EIP-1153）后，基于 `TSTORE` 的瞬态重入锁仅需约 100 Gas！"
      }
    }
  },
  {
    "id": "foundry-fuzzing",
    "num": 20,
    "track": "security",
    "tier": "free",
    "title": {
      "hu": "Foundry Fuzz Testing (`bound` és `vm.assume`)",
      "en": "Foundry Fuzz Testing (`bound` & `vm.assume`)",
      "zh": "Foundry 模糊测试（`bound` 与 `vm.assume`）"
    },
    "summary": {
      "hu": "Tesztelj tulajdonságokat 1 000+ véletlen bemeneten `bound(x, min, max)` segítségével az elbukó `vm.assume` helyett!",
      "en": "Fuzz properties across 1,000+ randomized inputs using `bound(x, min, max)` instead of rejecting via `vm.assume`!",
      "zh": "用 `bound(x, min, max)` 在千组随机输入上验证属性，避免过度 `vm.assume` 丢弃样本！"
    },
    "agenticNote": {
      "hu": "A fuzzing azonnal megtalálja a szélső értékeket (`int256.min`, `0`, `-1`), amelyekre emberi tesztelő nem is gondolna!",
      "en": "Fuzzing instantly uncovers corner cases like `type(int32).min`, `0`, and `-1`!",
      "zh": "模糊测试瞬间挖掘 `type(int32).min`、`0`、`-1` 等人工易遗漏边界！"
    },
    "code": "function testFuzz_ZeroBeatsNegative(int32 negTemp) public {\n    negTemp = int32(bound(int256(negTemp), -90, -1));\n    oracle.updateReading(\"hill\", 0, true);\n    oracle.updateReading(\"park\", negTemp, true);\n    oracle.setOffline(\"lake\");\n    (bool ok, bytes32 winner, int32 t) = oracle.warmest();\n    assertTrue(ok && winner == \"hill\" && t == 0);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "bound",
            "v": "[-90, -1]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `bound` minden véletlen értéket érvényes tartományba képez 0 eldobott futással.",
          "en": "`bound` clamps every fuzz input into `[-90, -1]` with zero wasted runs.",
          "zh": "`bound` 将所有随机输入映射进 `[-90, -1]`，零废弃用例。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "runs",
            "v": "1000/1000 PASS"
          }
        ],
        "out": [
          "[PASS] testFuzz_ZeroBeatsNegative(int32) (runs: 1000)"
        ],
        "explain": {
          "hu": "Bizonyítja minden `[-90..-1]` hőmérsékletre, hogy `Hill (0°C)` győz `Lake (offline)` mellett!",
          "en": "Proves across every negative reading in `[-90..-1]` that `Hill (0°C)` beats `Park` while `Lake` stays offline!",
          "zh": "对全部 `[-90..-1]` 负温验证 `Hill (0°C)` 胜出且 `Lake` 保持离线！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `bound(x, min, max)`, mint a `vm.assume(x >= min && x <= max)` Foundry fuzz tesztekben?",
        "en": "Why prefer `bound(x, min, max)` over `vm.assume(x >= min && x <= max)` in Foundry fuzzing?",
        "zh": "为什么在 Foundry 模糊测试中优先用 `bound` 而非 `vm.assume`？"
      },
      "opts": [
        {
          "hu": "A `vm.assume` túl sok elutasított bemenetnél leállítja a fuzzert; a `bound` minden futást hasznosít",
          "en": "`vm.assume` aborts the fuzzer when too many inputs are rejected; `bound` keeps 100% of runs valid",
          "zh": "`vm.assume` 丢弃过多样本会直接中止测试，而 `bound` 让 100% 样本有效"
        },
        {
          "hu": "A `bound` kevesebb tesztet futtat",
          "en": "`bound` runs fewer tests",
          "zh": "`bound` 跑更少用例"
        },
        {
          "hu": "A `vm.assume` csak `bool`-ra megy",
          "en": "`vm.assume` is bool-only",
          "zh": "限制类型"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj `bound`-ot számtartományokhoz, és `vm.assume`-ot csak ritka kizárásokhoz (pl. `addr != address(0)`).",
        "en": "Use `bound` for ranges and reserve `vm.assume` for rare exclusions like `addr != address(0)`.",
        "zh": "数值范围用 `bound`，极少数排除（如非零地址）才用 `vm.assume`。"
      }
    }
  },
  {
    "id": "invariant-testing",
    "num": 21,
    "track": "security",
    "tier": "free",
    "title": {
      "hu": "Foundry Invariáns (Stateful Fuzz) Tesztelés",
      "en": "Foundry Invariant (Stateful Fuzz) Testing",
      "zh": "Foundry 不变量（有状态模糊）测试"
    },
    "summary": {
      "hu": "Futtass véletlen sorrendű hívássorozatokat (befizetés, kivétel, frissítés) és ellenőrizd minden lépés után a rendszer-invariánsokat!",
      "en": "Execute random multi-step call sequences and assert protocol invariants hold after every single state transition!",
      "zh": "随机组合多步调用序列，并在每一步状态转移后断言协议全局不变量恒成立！"
    },
    "agenticNote": {
      "hu": "Az invariáns tesztelés olyan több-tranzakciós logikai hibákat talál meg, amelyeket egyetlen unit teszt sem látna!",
      "en": "Invariant testing uncovers multi-transaction accounting bugs invisible to unit tests!",
      "zh": "不变量测试能发现单元测试完全看不到的跨交易会计逻辑漏洞！"
    },
    "code": "function invariant_VaultSolvency() public view {\n    // Vault ETH balance must ALWAYS cover sum of user deposits:\n    assertGe(address(vault).balance, handler.ghostTotalDeposited());\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "prefix",
            "v": "invariant_"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `invariant_` előtagú tesztet a Foundry minden véletlen hívás-szekvencia után automatikusan lefuttatja!",
          "en": "Foundry runs every `invariant_` function after randomized multi-call sequences!",
          "zh": "Foundry 在每组随机调用序列后自动执行所有 `invariant_` 断言！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "depth",
            "v": "256 runs x 15 calls"
          }
        ],
        "out": [
          "[PASS] invariant_VaultSolvency() (runs: 256, calls: 3840)"
        ],
        "explain": {
          "hu": "3 840 véletlen tranzakció alatt egyszer sem sérült a fizetőképességi invariáns!",
          "en": "3,840 randomized calls verified solvency never broke once!",
          "zh": "3840 次随机交互验证金库偿付能力始终成立！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miben ad többet a Foundry invariáns (stateful fuzz) tesztelés a normál stateless fuzz tesztnél?",
        "en": "What does stateful invariant testing catch that stateless fuzzing cannot?",
        "zh": "有状态不变量测试能捕获哪些无状态模糊测试抓不到的漏洞？"
      },
      "opts": [
        {
          "hu": "Több egymást követő, különböző hívóktól érkező tranzakció kombinációjából adódó állapot-eltéréseket",
          "en": "Multi-step state-machine and accounting bugs triggered only across sequences of calls",
          "zh": "仅在多笔跨用户连续交易序列中才会触发的状态机与记账漏洞"
        },
        {
          "hu": "Szintaktikai hibákat",
          "en": "Syntax errors",
          "zh": "语法错误"
        },
        {
          "hu": "Csak gázárat",
          "en": "Gas prices only",
          "zh": "只测 Gas 价"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Handler + Ghost variables + `invariant_` a top DeFi audit cégek alapmódszere.",
        "en": "Handler contracts + ghost variables + `invariant_` are standard at top audit firms.",
        "zh": "Handler 合约加幽灵变量加 `invariant_` 是顶级安全审计公司的标配。"
      }
    }
  },
  {
    "id": "slither-static",
    "num": 22,
    "track": "security",
    "tier": "free",
    "title": {
      "hu": "Statikus Biztonsági Elemzés (`slither` & `aderyn`)",
      "en": "Static Security Analysis (`slither` & `aderyn`)",
      "zh": "静态安全审计（`slither` 与 `aderyn`）"
    },
    "summary": {
      "hu": "Futtass automatikus statikus detektorokat visszatámadásra, kezeletlen visszatérési értékekre és árnyékolt változókra.",
      "en": "Run automated static detectors for reentrancy, unchecked return values, and shadowed state variables.",
      "zh": "运行自动化静态检测器扫描重入、未检查返回值与状态变量遮蔽。"
    },
    "agenticNote": {
      "hu": "A `slither --json -` kimenet közvetlenül betáplálható a Web3 önjavító ágens hurokba!",
      "en": "`slither --json -` feeds exact vulnerability locations directly into self-healing Web3 agents!",
      "zh": "`slither --json -` 可将精确漏洞位置直接送入 Web3 自愈智能体！"
    },
    "code": "# CI Static Security Gate:\n# slither . --fail-high --json slither-report.json\n// Checked: 0 High, 0 Medium (reentrancy, unchecked-transfer, tx-origin)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "tool",
            "v": "Slither AST/IR"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Slither köztes SlithIR gráfon keresi a klasszikus 90+ EVM sebezhetőséget.",
          "en": "Slither analyzes Solidity IR across 90+ EVM vulnerability detectors.",
          "zh": "Slither 在 SlithIR 中间表示上运行 90+ 项 EVM 漏洞检测器。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "gate",
            "v": "--fail-high PASS"
          }
        ],
        "out": [
          "Slither: 0 High, 0 Medium findings -> CI PASS"
        ],
        "explain": {
          "hu": "`--fail-high` azonnal blokkolja a magas súlyosságú sebezhetőségeket tartalmazó PR-t.",
          "en": "`--fail-high` blocks PRs introducing any high-severity finding.",
          "zh": "`--fail-high` 立即拦截包含高危漏洞的 PR。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen előnyt ad a `slither` a `forge test` mellé egy Web3 CI pipeline-ban?",
        "en": "What does `slither` add alongside `forge test` in a Web3 CI pipeline?",
        "zh": "在 Web3 CI 流水线中，`slither` 相比 `forge test` 补充了什么能力？"
      },
      "opts": [
        {
          "hu": "Olyan biztonsági mintákat is észrevesz (pl. `tx.origin`, kezeletlen `.call`, reentrancy), amelyekre nem írtál külön tesztet",
          "en": "Detects known vulnerability patterns (`tx.origin`, unchecked calls, reentrancy) even without custom tests",
          "zh": "即使未编写专门测试，也能静态扫描出 `tx.origin`、未校验调用与重入等已知风险"
        },
        {
          "hu": "Helyettesíti az összes tesztet",
          "en": "Replaces all unit tests",
          "zh": "替代所有单元测试"
        },
        {
          "hu": "Bányászik blokkokat",
          "en": "Mines blocks",
          "zh": "挖矿"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Unit teszt + Fuzz + Invariáns + Slither = mélységi okosszerződés-biztonság.",
        "en": "Unit + Fuzz + Invariant + Slither forms layered smart-contract assurance.",
        "zh": "单测 + 模糊 + 不变量 + Slither 构筑多层合约防线。"
      }
    }
  },
  {
    "id": "frontrunning-mev",
    "num": 23,
    "track": "security",
    "tier": "free",
    "title": {
      "hu": "Slippage védelem, Deadline és MEV / Sandwich védelem",
      "en": "Slippage, Deadlines & MEV Sandwich Defense",
      "zh": "滑点保护、截止时间与抗 MEV 夹子攻击"
    },
    "summary": {
      "hu": "Soha ne küldj `amountOutMin = 0` vagy végtelen `deadline` swapot — a MEV botok 1 blokkon belül 99%-ot kiszednek belőle!",
      "en": "Never submit `amountOutMin = 0` or infinite `deadline` swaps — MEV bots sandwich them in 1 block!",
      "zh": "绝不提交 `amountOutMin = 0` 或永不过期的兑换交易——MEV 机器人会在单区块内发动夹子攻击！"
    },
    "agenticNote": {
      "hu": "Az on-chain kereskedő ágenseknek kötelező a szigorú `minOut` + rövid `deadline` + privát RPC (Flashbots Protect).",
      "en": "On-chain execution agents MUST enforce strict `minOut`, short `deadline`, and private RPC submission.",
      "zh": "链上执行智能体必须强制严格 `minOut`、短 `deadline` 与私有 RPC 提交。"
    },
    "code": "error SlippageExceeded(uint256 got, uint256 minOut);\nerror Expired(uint256 deadline);\nfunction checkSwap(uint256 got, uint256 minOut, uint256 deadline) internal view {\n    if (block.timestamp > deadline) revert Expired(deadline);\n    if (got < minOut) revert SlippageExceeded(got, minOut);\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "deadline",
            "v": "short window"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Lejárt mempool tranzakció nem futhat le napokkal később rossz áron.",
          "en": "Prevents stale mempool transactions from executing days later at awful prices.",
          "zh": "防止滞留内存池的交易数天后以极差价格成交。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "minOut",
            "v": "strict > 0"
          }
        ],
        "out": [
          "MEV sandwich protection verified: minOut & deadline enforced"
        ],
        "explain": {
          "hu": "Ha a sandwich támadás a `minOut` alá nyomná a kimenetet, a tranzakció atomikusan visszagörget!",
          "en": "If a sandwich pushes output below `minOut`, the swap reverts atomically!",
          "zh": "一旦夹子攻击将到手金额压低于 `minOut`，整笔交易原子回滚！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy DeFi swap ágens `amountOutMin = 0` értékkel küld tranzakciót a publikus mempoolba?",
        "en": "What happens if a DeFi agent submits a swap with `amountOutMin = 0` to the public mempool?",
        "zh": "若 DeFi 智能体向公共内存池发送 `amountOutMin = 0` 的交易会发生什么？"
      },
      "opts": [
        {
          "hu": "Egy MEV sandwich bot elé és mögé ékelődve ellophatja a tranzakció értékének nagy részét",
          "en": "An MEV sandwich bot can front-run and back-run it, draining nearly the entire trade value",
          "zh": "MEV 夹子机器人可前后夹击，抽走几乎全部交易价值"
        },
        {
          "hu": "0% díjat kap",
          "en": "Gets 0% fee",
          "zh": "免手续费"
        },
        {
          "hu": "Gyorsabban bányásszák",
          "en": "Mines faster",
          "zh": "打包更快"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig számolj pontos `minOut`-ot off-chain idézetből + rövid `deadline`!",
        "en": "Always compute strict `minOut` from a fresh quote plus a tight `deadline`!",
        "zh": "务必结合最新报价计算严格 `minOut` 并设置紧凑 `deadline`！"
      }
    }
  },
  {
    "id": "pull-over-push",
    "num": 24,
    "track": "security",
    "tier": "free",
    "title": {
      "hu": "Pull-over-Push kifizetés (DoS elleni védelem)",
      "en": "Pull-over-Push Payouts (DoS Defense)",
      "zh": "拉取式提款（Pull-over-Push 防 DoS）"
    },
    "summary": {
      "hu": "Soha ne utalj ciklusban több címzettnek — egyetlen visszautasító szerződés blokkolná az összes többi kifizetését!",
      "en": "Never loop ETH payouts to external addresses — one reverting receiver permanently DoSes everyone else!",
      "zh": "切勿在循环中向多个外部地址推送 ETH——单个恶意拒收合约会永久瘫痪全员提款！"
    },
    "agenticNote": {
      "hu": "A Pull minta (mindenki maga hívja a `claim()`-et) garantálja a megszakíthatatlan üzemidőt.",
      "en": "The Pull pattern (each recipient calls `claim()`) isolates receiver failures completely.",
      "zh": "拉取模式（各自调用 `claim()`）将单个接收方故障彻底隔离。"
    },
    "code": "mapping(address => uint256) public claimable;\nfunction credit(address user, uint256 amt) internal { claimable[user] += amt; }\nfunction claim() external nonReentrant {\n    uint256 amt = claimable[msg.sender];\n    if (amt == 0) revert ZeroBalance();\n    claimable[msg.sender] = 0;\n    (bool ok, ) = msg.sender.call{value: amt}(\"\");\n    if (!ok) revert TransferFailed();\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "push",
            "v": "0 external calls"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `credit()` csak belső könyvelést frissít, sosem akadhat el külső címzett miatt.",
          "en": "`credit()` updates internal accounting only and can never be DoSed.",
          "zh": "`credit()` 仅更新内部账本，绝不会被外部接收方卡死。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "pull",
            "v": "isolated claim()"
          }
        ],
        "out": [
          "Pull-over-Push verified: reverting receiver cannot block others"
        ],
        "explain": {
          "hu": "Minden felhasználó a saját gázán, izoláltan hívja le a járandóságát CEI védelemmel.",
          "en": "Each user withdraws on their own gas under CEI protection.",
          "zh": "每个用户自付 Gas 独立提款，全程受 CEI 保护。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért okozhat végleges DoS-t egy `for (i) recipients[i].call{value: x}(\"\")` kifizető ciklus?",
        "en": "Why can looping `for (i) recipients[i].call{value: x}(\"\")` permanently brick a contract?",
        "zh": "为什么循环向多个地址发送 ETH 会导致合约永久瘫痪（DoS）？"
      },
      "opts": [
        {
          "hu": "Egyetlen rosszindulatú vagy `revert`-elő fogadó szerződés (vagy a blokk gázlimit túllépése) mindenki más kifizetését meghiúsítja",
          "en": "One reverting receiver contract (or exceeding block gas limit) blocks payouts for every other user",
          "zh": "任意一个拒收合约（或数组过长超区块 Gas 上限）都会让所有其他用户无法领款"
        },
        {
          "hu": "A Solidity tiltja a `for` ciklust",
          "en": "Solidity forbids `for` loops",
          "zh": "Solidity 禁止 `for` 循环"
        },
        {
          "hu": "Kétszer fizet",
          "en": "Pays twice",
          "zh": "重复付款"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig használd a Pull-over-Push (`claim()`) mintát kifizetéseknél!",
        "en": "Always prefer Pull-over-Push (`claim()`) for multi-recipient payouts!",
        "zh": "多收款方分账务必采用 Pull-over-Push（`claim()`）模式！"
      }
    }
  },
  {
    "id": "circuit-breaker-pause",
    "num": 25,
    "track": "security",
    "tier": "free",
    "title": {
      "hu": "Vészfék (`Pausable`) és Timelock Governance",
      "en": "Emergency `Pausable` & Timelock Governance",
      "zh": "紧急暂停（`Pausable`）与时间锁治理"
    },
    "summary": {
      "hu": "Adj azonnali `pause()` vészféket kritikus incidensekre, de az admin paraméter-módosításokat kösd 48 órás Timelockhoz!",
      "en": "Provide an instant `pause()` circuit breaker for exploits while gating upgrades behind a 48h Timelock!",
      "zh": "为漏洞应急配备即时 `pause()` 熔断开关，同时将合约升级锁在 48 小时时间锁之后！"
    },
    "agenticNote": {
      "hu": "Így egy megfigyelő biztonsági ágens 1 blokkon belül megállíthatja a kifolyást (`pause`), de sosem utalhat ki pénzt!",
      "en": "A guardian agent can trigger `pause()` in 1 block to stop an exploit while having ZERO withdrawal power!",
      "zh": "守护智能体可在单区块内触发 `pause()` 止损，同时对资金具备零提取权限！"
    },
    "code": "bool public paused;\nerror ContractPaused();\nmodifier whenNotPaused() {\n    if (paused) revert ContractPaused();\n    _;\n}\nfunction pause() external onlyGuardian { paused = true; }",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "role",
            "v": "Guardian (pause only)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Külön `onlyGuardian` szerep: CSAK megállítani tud, pénzt mozgatni vagy feloldani nem!",
          "en": "Dedicated `onlyGuardian` role can ONLY pause — zero access to funds or upgrades!",
          "zh": "专用 `onlyGuardian` 角色仅能暂停，对资金和升级零权限！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "state",
            "v": "paused=true"
          }
        ],
        "out": [
          "Guardian triggered circuit breaker -> withdrawals frozen safely"
        ],
        "explain": {
          "hu": "Tiszta szerepkör-szétválasztás: gyors vészfék + lassú, multisig/timelock feloldás.",
          "en": "Clean separation: fast pause guardian + slow multisig/timelock recovery.",
          "zh": "清晰权责分离：快速熔断守护 + 慢速多签时间锁恢复。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes elkülöníteni a `GUARDIAN` (`pause()`) szerepkört az `ADMIN` / `TIMELOCK` (upgrade/unpause) szerepkörtől?",
        "en": "Why separate the `GUARDIAN` (`pause()`) role from `ADMIN` / `TIMELOCK` (upgrade/unpause)?",
        "zh": "为什么应将 `GUARDIAN`（`pause()`）角色与 `ADMIN`/`TIMELOCK` 分离？"
      },
      "opts": [
        {
          "hu": "Az automatizált biztonsági ágens másodpercek alatt megállíthat egy támadást anélkül, hogy lopni vagy kódot cserélni tudna",
          "en": "An automated security agent can halt an active exploit in seconds with zero ability to steal funds or upgrade code",
          "zh": "自动化安全智能体可秒级止损，且即使失陷也无权窃取资金或升级合约"
        },
        {
          "hu": "Kevesebb kód",
          "en": "Less code",
          "zh": "代码更少"
        },
        {
          "hu": "Nincs ok",
          "en": "No reason",
          "zh": "没有原因"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A legkisebb jogosultság elve a DeFi protokoll-védelemben.",
        "en": "Least privilege applied to on-chain incident response.",
        "zh": "将最小权限原则落到链上应急响应实处。"
      }
    }
  },
  {
    "id": "foundry-scripts",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Determinisztikus telepítés (`forge script` & `--broadcast`)",
      "en": "Deterministic Deploys (`forge script`)",
      "zh": "确定性部署（`forge script`）"
    },
    "summary": {
      "hu": "Írj reprodukálható telepítő szkripteket Solidity-ban (`Script`), először szimulálva, csak utána `--broadcast --verify`!",
      "en": "Write reproducible Solidity deploy scripts, dry-run simulating first before `--broadcast --verify`!",
      "zh": "用 Solidity 编写可复现部署脚本，先干跑模拟再 `--broadcast --verify`！"
    },
    "agenticNote": {
      "hu": "Soha ne tégy nyers privát kulcsot `.env` parancssorba — használj Foundry titkosított keystore-t (`--account`) vagy hardvertárcát!",
      "en": "Never paste raw private keys into CLI flags — use encrypted Foundry keystores (`--account`) or hardware wallets!",
      "zh": "绝不把明文私钥写进命令行——改用加密 Foundry Keystore（`--account`）或硬件钱包！"
    },
    "code": "contract DeployWeather is Script {\n    function run() external {\n        vm.startBroadcast();\n        new WeatherOracle();\n        vm.stopBroadcast();\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "dry-run",
            "v": "simulated first"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`--broadcast` nélkül a Foundry lokális fork-on szimulálja a teljes telepítést és gáz-becslést!",
          "en": "Without `--broadcast`, Foundry dry-runs the full deploy and gas report locally!",
          "zh": "不加 `--broadcast` 时 Foundry 在本地完整模拟部署与 Gas 估算！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "keystore",
            "v": "--account deployer"
          }
        ],
        "out": [
          "Simulation complete -> WeatherOracle @ 0x5FbDB... (verified)"
        ],
        "explain": {
          "hu": "Csak zöld szimuláció és teszt után engedélyezz `--broadcast`-ot!",
          "en": "Broadcast only after clean simulation and full test pass!",
          "zh": "仅在模拟与测试全绿后才放行 `--broadcast`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a legbiztonságosabb módja a telepítő kulcs kezelésének `forge script` futtatásakor?",
        "en": "What is the safest way to supply a deployer key to `forge script`?",
        "zh": "运行 `forge script` 时最安全的部署密钥管理方式是什么？"
      },
      "opts": [
        {
          "hu": "Hardver pénztárca (`--ledger`/`--trezor`) vagy jelszóval titkosított `cast wallet` keystore (`--account`)",
          "en": "Hardware wallet (`--ledger`/`--trezor`) or encrypted `cast wallet` keystore (`--account`)",
          "zh": "硬件钱包（`--ledger`/`--trezor`）或加密的 `cast wallet` Keystore（`--account`）"
        },
        {
          "hu": "Nyílt privát kulcs a `foundry.toml`-ban",
          "en": "Plaintext private key in `foundry.toml`",
          "zh": "把明文私钥写进 `foundry.toml`"
        },
        {
          "hu": "Commitold GitHubra",
          "en": "Commit it to GitHub",
          "zh": "提交到 GitHub"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `cast wallet import` titkosított keystore-t készít, így a nyers kulcs sosem kerül a shell history-ba.",
        "en": "`cast wallet import` keeps raw private keys out of `.env` files and shell history.",
        "zh": "`cast wallet import` 让明文私钥绝不进入 `.env` 与命令行历史。"
      }
    }
  },
  {
    "id": "fork-testing",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Mainnet Fork Tesztelés (`--fork-url` & `vm.createSelectFork`)",
      "en": "Mainnet Fork Testing (`--fork-url`)",
      "zh": "主网分叉测试（`--fork-url`）"
    },
    "summary": {
      "hu": "Tesztelj valódi élő főhálózati protokollok (Uniswap, Chainlink, USDT) ellen 0 dollár gázdíjjal, rögzített blokkszámon!",
      "en": "Test against live mainnet protocols (USDT, Chainlink, Uniswap) for $0 gas at a pinned block number!",
      "zh": "在固定主网区块高度上零 Gas 成本直连真实 USDT、Chainlink 与 Uniswap 测试！"
    },
    "agenticNote": {
      "hu": "Rögzített `--fork-block-number` nélkül a tesztek elromlanának, ahogy az élő lánc változik — pin-eld a blokkot a 100%-os determinizmusért!",
      "en": "Pin `--fork-block-number` so fork tests cache RPC calls and stay 100% deterministic in CI!",
      "zh": "固定 `--fork-block-number` 可缓存 RPC 并在 CI 中保持 100% 确定性！"
    },
    "code": "function setUp() public {\n    // Pinned mainnet block for deterministic fork tests:\n    // vm.createSelectFork(vm.envString(\"ETH_RPC_URL\"), 21_000_000);\n    oracle = new WeatherOracle();\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "block",
            "v": "pinned #21,000,000"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A rögzített blokkszám gyors helyi RPC cache-t és reprodukálható állapotot ad.",
          "en": "Pinned block enables local RPC caching and bit-exact state across CI runs.",
          "zh": "固定区块号支持本地 RPC 缓存与 CI 精确复现。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "cost",
            "v": "$0 real ETH"
          }
        ],
        "out": [
          "Mainnet fork test PASSED at block #21000000"
        ],
        "explain": {
          "hu": "Valódi éles tokenekkel és orákulumokkal ellenőrizheted a szerződést élesítés előtt.",
          "en": "Validates real mainnet integrations before risking real user funds.",
          "zh": "在触及真实资金前验证所有主网外部协议集成。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos megadni a pontos blokkszámot (`--fork-block-number`) Foundry fork teszteknél?",
        "en": "Why pin an explicit block number in Foundry fork tests?",
        "zh": "为什么在 Foundry 分叉测试中要固定区块号？"
      },
      "opts": [
        {
          "hu": "Determinisztikus, reprodukálható állapotot és gyors helyi RPC cache-t biztosít",
          "en": "Guarantees deterministic state and enables fast local RPC disk caching",
          "zh": "确保状态确定可复现，并开启极速本地 RPC 磁盘缓存"
        },
        {
          "hu": "Olcsóbb tőle a mainnet gáz",
          "en": "Lowers mainnet gas",
          "zh": "降低主网 Gas"
        },
        {
          "hu": "Kötelező csak 0-s blokkra",
          "en": "Only block 0 works",
          "zh": "只能用 0 号块"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Rögzítetlen legfrissebb blokknál az árak és egyenlegek 12 másodpercenként változnának.",
        "en": "Unpinned head blocks shift every 12 seconds, causing flaky CI tests.",
        "zh": "不固定块高时链上状态每 12 秒变动，必然导致 CI 测试抖动。"
      }
    }
  }
];
