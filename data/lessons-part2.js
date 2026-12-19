window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "create2-deterministic",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`CREATE2` Determinisztikus Multi-Chain Címek",
      "en": "`CREATE2` Deterministic Multi-Chain Addresses",
      "zh": "`CREATE2` 跨链确定性合约地址"
    },
    "summary": {
      "hu": "Telepítsd a szerződésedet pontosan ugyanarra az `0x...` címre Ethereumon, Base-en, Arbitrumon és Optimismen `salt`-tal!",
      "en": "Deploy your contract to the exact same `0x...` address across Ethereum, Base, and Arbitrum using `CREATE2`!",
      "zh": "利用 `CREATE2` 与 `salt` 在 Ethereum、Base、Arbitrum 上部署到完全相同的合约地址！"
    },
    "agenticNote": {
      "hu": "Az egységes multi-chain cím leegyszerűsíti az ágensek konfigurációját és a kliens SDK-kat.",
      "en": "Identical addresses across L2s simplify agent configs and client SDK routing.",
      "zh": "全链统一合约地址大幅简化智能体配置与前端 SDK 路由。"
    },
    "code": "function deployOracle(bytes32 salt) external returns (address addr) {\n    WeatherOracle w = new WeatherOracle{salt: salt}();\n    return address(w);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "opcode",
            "v": "CREATE2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A cím `keccak256(0xff ++ factory ++ salt ++ keccak256(initCode))` — előre kiszámítható!",
          "en": "Address depends solely on factory, `salt`, and `initCode` hash — computable before deployment!",
          "zh": "地址仅由工厂地址、`salt` 与 `initCode` 哈希决定，部署前即可精确算出！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "multi-chain",
            "v": "same 0x addr"
          }
        ],
        "out": [
          "Deployed deterministically to 0x7A21... across Base & Arbitrum"
        ],
        "explain": {
          "hu": "Mindegyik EVM láncon azonos címen érhető el a `WeatherOracle`.",
          "en": "Reaches the exact same `WeatherOracle` address on every EVM L2.",
          "zh": "在每条 EVM 二层链上均位于同一地址。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mely 3 tényezőtől függ egy `CREATE2`-vel telepített szerződés címe?",
        "en": "Which 3 inputs determine a `CREATE2` contract address?",
        "zh": "`CREATE2` 部署的合约地址由哪 3 个输入决定？"
      },
      "opts": [
        {
          "hu": "A telepítő (factory) címe, a `salt` és az `initCode` (konstruktor bájtkód) hash-e",
          "en": "Deployer address, `salt`, and `keccak256(initCode)`",
          "zh": "工厂合约地址、`salt` 与 `keccak256(initCode)`"
        },
        {
          "hu": "Az aktuális blokk időbélyege",
          "en": "Current block timestamp",
          "zh": "当前区块时间戳"
        },
        {
          "hu": "A gázár",
          "en": "Gas price",
          "zh": "Gas 价格"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Emiatt független a deployer `nonce`-ától, szemben a hagyományos `CREATE`-tel!",
        "en": "Independent of deployer nonce, unlike legacy `CREATE`!",
        "zh": "与传统 `CREATE` 不同，完全不依赖部署者 `nonce`！"
      }
    }
  },
  {
    "id": "transient-storage",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "EIP-1153 `transient` tárolás (`tstore` / `tload`)",
      "en": "EIP-1153 `transient` Storage (Cancun)",
      "zh": "EIP-1153 瞬态存储 `transient`（Cancun）"
    },
    "summary": {
      "hu": "Használj tranzakció végén automatikusan törlődő, 100-gázos `transient` reentrancy zárat Solidity 0.8.28-ban!",
      "en": "Use 100-gas `transient` reentrancy locks in Solidity 0.8.28 that auto-clear at transaction end!",
      "zh": "在 Solidity 0.8.28 中使用仅 100 Gas 且交易结束自动清零的 `transient` 重入锁！"
    },
    "agenticNote": {
      "hu": "Akár 95%-kal olcsóbb reentrancy-védelem minden nagy forgalmú DeFi és ágens vault tranzakciónál.",
      "en": "Cuts reentrancy guard gas by ~95% on high-frequency DeFi and agent vault transactions.",
      "zh": "为高频 DeFi 与智能体金库交易削减约 95% 重入锁 Gas。"
    },
    "code": "// Solidity 0.8.28 native transient storage:\nbool transient locked;\nmodifier nonReentrant() {\n    if (locked) revert ReentrantCall();\n    locked = true;\n    _;\n    locked = false;\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "opcode",
            "v": "TSTORE / TLOAD (100 gas)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `transient` változó nem ír tartós lemezre — 100 gáz a 20 000 helyett!",
          "en": "`transient` lives only for the duration of one tx — 100 gas instead of 20,000!",
          "zh": "`transient` 仅在单笔交易生命周期内存在，仅需 100 Gas！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "reset",
            "v": "auto-cleared after tx"
          }
        ],
        "out": [
          "Transient nonReentrant lock overhead: ~200 gas total"
        ],
        "explain": {
          "hu": "Mindig állítsd vissza `locked = false`-ra is, ha több belső hívás lehet ugyanabban a tranzakcióban (ERC-4337/multicall)!",
          "en": "Still clear `locked = false` explicitly so multicall/ERC-4337 batches work cleanly!",
          "zh": "仍应显式置回 `locked = false`，确保 Multicall 与 ERC-4337 批处理正常工作！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Meddig őrzi meg értékét egy `transient` (EIP-1153) változó az EVM-ben?",
        "en": "How long does an EIP-1153 `transient` storage variable retain its value?",
        "zh": "EIP-1153 `transient` 瞬态存储变量的值保留多久？"
      },
      "opts": [
        {
          "hu": "Kizárólag az aktuális tranzakció végéig, utána automatikusan 0-ra törlődik",
          "en": "Only until the end of the current transaction, then it automatically clears to 0",
          "zh": "仅保留到当前交易结束，随后自动清零"
        },
        {
          "hu": "Örökre a blokkláncon",
          "en": "Forever on-chain",
          "zh": "永久保存在链上"
        },
        {
          "hu": "100 blokkig",
          "en": "For 100 blocks",
          "zh": "保留 100 个区块"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tökéletes reentrancy zárakhoz, flash-loan callbackekhez és tranzakción belüli engedélyekhez.",
        "en": "Ideal for reentrancy locks, flash-loan callbacks, and single-tx approvals.",
        "zh": "完美契合重入锁、闪电贷回调与单交易临时授权。"
      }
    }
  },
  {
    "id": "fixed-point-math",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Fixpontos Matematika (`1e18` WAD & Osztás Előtti Szorzás)",
      "en": "Fixed-Point Math (`1e18` WAD & Multiply First)",
      "zh": "定点数数学（`1e18` WAD 与先乘后除）"
    },
    "summary": {
      "hu": "Az EVM-ben nincs lebegőpontos szám — használj `1e18` skálázást és mindig SZOROZZ, mielőtt OSZTANÁL!",
      "en": "The EVM has no floating point — scale with `1e18` (WAD) and always MULTIPLY before DIVIDING!",
      "zh": "EVM 无浮点数——使用 `1e18`（WAD）定标，并始终先乘后除避免精度归零！"
    },
    "agenticNote": {
      "hu": "`(5 / 10) * 100 == 0` míg `(5 * 100) / 10 == 50` — az osztás előtti szorzás megakadályozza a kerekítési nullázódást!",
      "en": "`(5 / 10) * 100 == 0` while `(5 * 100) / 10 == 50` — multiply first or use `Math.mulDiv`!",
      "zh": "`(5 / 10) * 100 == 0` 而 `(5 * 100) / 10 == 50`——先乘后除或用 `Math.mulDiv`！"
    },
    "code": "// Convert Celsius (tenths, e.g. -25 = -2.5C) or fee bps safely:\nfunction feeOf(uint256 amount, uint256 bps) external pure returns (uint256) {\n    // Multiply first to avoid truncation to 0:\n    return (amount * bps) / 10_000;\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "order",
            "v": "(amount * bps) / 10_000"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Előbb szorzás, majd osztás 10 000 bázisponttal (1 bps = 0.01%).",
          "en": "Multiplies first before dividing by 10,000 basis points (1 bps = 0.01%).",
          "zh": "先乘后除以 10,000 基点（1 bps = 0.01%）。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "overflow",
            "v": "Math.mulDiv for 512-bit"
          }
        ],
        "out": [
          "feeOf(1000, 25) -> 2 (vs broken (1000/10000)*25 = 0!)"
        ],
        "explain": {
          "hu": "Nagy számoknál az OpenZeppelin `Math.mulDiv` 512-bites köztes pontossággal véd a túlcsordulástól!",
          "en": "For huge numbers, OpenZeppelin `Math.mulDiv` computes 512-bit intermediate precision without overflow!",
          "zh": "超大数值时用 OpenZeppelin `Math.mulDiv` 提供 512 位中间精度防溢出！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza a Solidity egész-aritmetika a `(99 / 100) * 1000` kifejezésre?",
        "en": "What does Solidity integer arithmetic return for `(99 / 100) * 1000`?",
        "zh": "Solidity 整数运算对 `(99 / 100) * 1000` 返回什么？"
      },
      "opts": [
        {
          "hu": "`0` (mert `99 / 100` lefelé `0`-ra csonkul!)",
          "en": "`0` (because `99 / 100` truncates to `0`!)",
          "zh": "`0`（因为 `99 / 100` 截断为 `0`！）"
        },
        {
          "hu": "`990`",
          "en": "`990`",
          "zh": "`990`"
        },
        {
          "hu": "`1000`",
          "en": "`1000`",
          "zh": "`1000`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Írj `(99 * 1000) / 100` (`990`) vagy `Math.mulDiv(99, 1000, 100)` kifejezést!",
        "en": "Always write `(99 * 1000) / 100` (`990`) or `Math.mulDiv`!",
        "zh": "务必写成 `(99 * 1000) / 100` 或 `Math.mulDiv`！"
      }
    }
  },
  {
    "id": "rpc-viem-alloy",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Modern Web3 Kliensek (`viem` / `cast`) & `eth_call` Szimuláció",
      "en": "Modern RPC (`viem` / `cast`) & `eth_call` Simulation",
      "zh": "现代 RPC（`viem`/`cast`）与 `eth_call` 交易前仿真"
    },
    "summary": {
      "hu": "Szimulálj minden író tranzakciót `eth_call`-lal küldés előtt, hogy 0 gázt pazarolj sikertelen revertre!",
      "en": "Simulate every write transaction with `eth_call` before signing so you never waste gas on reverts!",
      "zh": "签名前先用 `eth_call` 模拟每笔写交易，绝不为必然回滚的交易浪费 Gas！"
    },
    "agenticNote": {
      "hu": "A `cast call` / `eth_call` szimuláció az on-chain ágensek kötelező 'előnézeti fékje' minden éles aláírás előtt.",
      "en": "`eth_call` pre-flight simulation is a mandatory safety brake before any agent signs an on-chain tx.",
      "zh": "`eth_call` 预演仿真是任何智能体签署链上交易前的强制安全刹车。"
    },
    "code": "// Pre-flight read-only simulation via Foundry cast:\n// cast call $ORACLE \"warmest()(bool,bytes32,int32)\" --rpc-url $RPC\n// => true, 0x5061726b (\"Park\"), -2",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "rpc",
            "v": "eth_call (0 gas)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `eth_call` helyben lefuttatja az EVM-ben a hívást blokklánc-módosítás és gázdíj nélkül.",
          "en": "`eth_call` runs full EVM execution locally with zero gas cost and no state change.",
          "zh": "`eth_call` 在节点本地完整模拟 EVM 执行，零 Gas 且不改变链上状态。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "decoded",
            "v": "Park (-2C)"
          }
        ],
        "out": [
          "cast call -> (true, Park, -2) in 45ms"
        ],
        "explain": {
          "hu": "Csak sikeres `eth_call` szimuláció után szabad valódi tranzakciót aláírni!",
          "en": "Only proceed to sign a live transaction if pre-flight simulation succeeds!",
          "zh": "仅当预演仿真成功无报错时才允许进入真实签名！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért futtat minden éles Web3 ágens `eth_call` szimulációt a tranzakció aláírása előtt?",
        "en": "Why does every production Web3 agent run `eth_call` simulation before signing?",
        "zh": "为什么每个生产级 Web3 智能体签名前都要先跑 `eth_call` 仿真？"
      },
      "opts": [
        {
          "hu": "Ingyenesen előre megmutatja a pontos kimenetet, gázigényt és az esetleges revert okát",
          "en": "Previews exact return values, gas usage, and revert reasons for $0 before risking gas or funds",
          "zh": "零成本预览确切返回值、Gas 消耗与潜在回滚原因，避免损失资金"
        },
        {
          "hu": "Aláírja a tranzakciót",
          "en": "Signs the transaction",
          "zh": "直接签名"
        },
        {
          "hu": "Módosítja a főhálózatot",
          "en": "Mutates mainnet",
          "zh": "修改主网"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kombináld `eth_call` + Tenderly/Anvil state-diff ellenőrzéssel a maximális biztonságért.",
        "en": "Pair `eth_call` with full state-diff previews before signing.",
        "zh": "搭配状态变更预览（state diff）可实现最高级别交易安全。"
      }
    }
  },
  {
    "id": "multicall-batch",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`Multicall3` kötegelt on-chain olvasás",
      "en": "`Multicall3` Batched On-Chain Reads",
      "zh": "`Multicall3` 链上批量聚合读取"
    },
    "summary": {
      "hu": "Olvass ki 50 szenzor-állapotot egyetlen RPC `eth_call`-ban ugyanabból a blokkból atomikus konzisztenciával!",
      "en": "Read 50 station states in a single `Multicall3` RPC call at one atomic block height!",
      "zh": "通过 `Multicall3` 单次 RPC 原子读取同一区块高度下的 50 座站点状态！"
    },
    "agenticNote": {
      "hu": "Megszünteti a több-blokkos állapot-eltérést (skew) és 50x csökkenti az RPC rate-limit terhelést ágenseknél.",
      "en": "Eliminates cross-block read skew and cuts agent RPC rate-limit usage by 50x.",
      "zh": "彻底消除跨区块读取不一致，并将智能体 RPC 消耗降低 50 倍。"
    },
    "code": "// Multicall3 single-block atomic batch:\n// aggregate3([call(Hill), call(Park), call(Lake)])\n// => [(true, 0, true), (true, -4, true), (true, 0, false)] at block #21000042",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "rpc_calls",
            "v": "1 instead of 3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden szenzor olvasása pontosan ugyanabban az EVM blokk-állapotban fut le.",
          "en": "Every station reads from the exact same EVM block state atomically.",
          "zh": "所有站点在同一区块状态快照下原子读取。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "allowFailure",
            "v": "true per item"
          }
        ],
        "out": [
          "Multicall3: Hill(0,on), Park(-4,on), Lake(0,off) in 1 RPC"
        ],
        "explain": {
          "hu": "Az `allowFailure: true` révén egyetlen hibázó hívás sem töri el a többi olvasását.",
          "en": "`allowFailure: true` keeps one failing subcall from reverting the entire batch.",
          "zh": "`allowFailure: true` 保证单个子调用失败不会拖垮整批读取。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a `Multicall3` két fő előnye Web3 indexerek és ágensek számára?",
        "en": "What are the two main benefits of `Multicall3` for Web3 agents and frontends?",
        "zh": "`Multicall3` 为 Web3 智能体与前端带来哪两大收益？"
      },
      "opts": [
        {
          "hu": "Egyetlen RPC hívás (kevesebb rate-limit/késleltetés) ÉS garantáltan azonos blokk-állapot konzisztencia",
          "en": "One RPC round-trip (lower latency/cost) AND atomic same-block state consistency",
          "zh": "单次 RPC 往返（降延迟省限流）且保证同一区块高度原子一致"
        },
        {
          "hu": "Ingyenes ETH bányászat",
          "en": "Free ETH mining",
          "zh": "免费挖 ETH"
        },
        {
          "hu": "Privát kulcs generálás",
          "en": "Private key generation",
          "zh": "生成私钥"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Multicall3` szinte minden EVM láncon ugyanazon az `0xcA11bde05977b3631167028862bE2a173976CA11` címen elérhető!",
        "en": "`Multicall3` is deployed deterministically at `0xcA11bde05977b3631167028862bE2a173976CA11` across chains!",
        "zh": "`Multicall3` 在几乎所有 EVM 链上都固定部署于 `0xcA11...CA11`！"
      }
    }
  },
  {
    "id": "natspec-docs",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "NatSpec dokumentáció (`@notice`, `@param`, `@return`)",
      "en": "NatSpec Documentation (`@notice`, `@dev`)",
      "zh": "NatSpec 规范注释（`@notice`、`@dev`）"
    },
    "summary": {
      "hu": "Dokumentáld minden publikus függvény invariánsait NatSpec-kel, amelyet a pénztárcák és az AI auditorok közvetlenül olvasnak.",
      "en": "Document every public function and invariant with NatSpec read directly by wallets and AI auditors.",
      "zh": "用 NatSpec 注释清晰记录公共函数与不变量，供钱包与 AI 审计器直接解析。"
    },
    "agenticNote": {
      "hu": "Az egyértelmű `@dev` invariánsok (`// isOnline==false means offline, never 0C`) segítik az automatikus biztonsági auditot.",
      "en": "Explicit `@dev` invariants guide automated security auditors and formal verifiers.",
      "zh": "清晰的 `@dev` 不变量说明直接指导自动安全审计与形式化验证。"
    },
    "code": "/// @notice Returns the warmest online weather station.\n/// @dev Offline stations have isOnline=false and are excluded even if tempC==0.\n/// @return hasData False only if every station is offline.\nfunction warmest() external view returns (bool hasData, bytes32 id, int32 tempC);",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "@notice",
            "v": "user-facing"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`@notice` a felhasználók és pénztárcák számára értelmezhető leírás.",
          "en": "`@notice` explains behavior for end users and signing wallets.",
          "zh": "`@notice` 面向终端用户与签名钱包解释行为。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "@dev",
            "v": "auditor invariant"
          }
        ],
        "out": [
          "forge doc -> NatSpec compiled cleanly"
        ],
        "explain": {
          "hu": "`@dev` rögzíti a szerződés pontos belső invariánsait a fejlesztők és auditorok számára.",
          "en": "`@dev` documents exact contract invariants for developers and auditors.",
          "zh": "`@dev` 为开发者与审计师明确内部安全不变量。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik paranccsal generál a Foundry automatikusan dokumentációs oldalt a NatSpec kommentekből?",
        "en": "Which Foundry command builds documentation directly from NatSpec comments?",
        "zh": "哪条 Foundry 命令直接从 NatSpec 注释生成文档？"
      },
      "opts": [
        {
          "hu": "`forge doc`",
          "en": "`forge doc`",
          "zh": "`forge doc`"
        },
        {
          "hu": "`forge kill`",
          "en": "`forge kill`",
          "zh": "`forge kill`"
        },
        {
          "hu": "`cast send`",
          "en": "`cast send`",
          "zh": "`cast send`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `forge doc` + `forge inspect ... userdoc/devdoc` géppel olvasható JSON-t is exportál!",
        "en": "`forge inspect ... devdoc` even exports machine-readable NatSpec JSON!",
        "zh": "`forge inspect ... devdoc` 还可导出机器可读的 NatSpec JSON！"
      }
    }
  },
  {
    "id": "l2-gas-calldata",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "L2 Rollup optimalizáció (Base / Arbitrum / Optimism)",
      "en": "L2 Rollup Gas Optimization (Base / Arbitrum)",
      "zh": "L2 Rollup 费用优化（Base / Arbitrum）"
    },
    "summary": {
      "hu": "L2-n a költség jelentős része az L1 adat-közzétételi (`calldata`/blob) bájtszám — használj tömör `bytes32` / `int32` bemeneteket!",
      "en": "On L2 rollups, L1 data availability dominates fees — keep calldata compact with `bytes32` / `int32`!",
      "zh": "在 L2 Rollup 上 L1 数据可用性费用占大头——用紧凑的 `bytes32`/`int32` 压缩 Calldata！"
    },
    "agenticNote": {
      "hu": "Tömör kötegelt orákulum-frissítéssel az ágens 10x több szenzor-adatot írhat fel azonos L2 költségkeretből.",
      "en": "Compact batched oracle payloads let agents publish 10x more telemetry on the same L2 budget.",
      "zh": "紧凑批量预言机载荷让智能体用同样 L2 预算上链 10 倍遥测数据。"
    },
    "code": "// Compact packed batch update for L2 Rollups:\nstruct BatchItem { bytes32 id; int32 tempC; bool isOnline; }\nfunction updateBatch(BatchItem[] calldata items) external onlyOwner { /* ... */ }",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "L2",
            "v": "batched calldata"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen kötegelt tranzakció megosztja a 21 000 alap-gázt és csökkenti a fejléc-bájtokat.",
          "en": "Batching amortizes the 21,000 base tx gas across all station updates.",
          "zh": "批量上链将 21,000 基础交易 Gas 均摊到所有站点更新中。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "gas",
            "v": "-65% on Base L2"
          }
        ],
        "out": [
          "L2 batch update (3 stations): 1 tx, minimal blob bytes"
        ],
        "explain": {
          "hu": "EIP-4844 blobok + kompakt batch = filléres on-chain orákulum frissítés.",
          "en": "EIP-4844 blobs plus compact batching deliver sub-cent L2 oracle updates.",
          "zh": "EIP-4844 Blob 加紧凑批处理实现亚美分级 L2 预言机更新。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes több szenzor-frissítést egyetlen `updateBatch` hívásba csomagolni L2-n?",
        "en": "Why batch multiple sensor updates into a single `updateBatch` tx on L2 rollups?",
        "zh": "为什么在 L2 上推荐用 `updateBatch` 批量提交多条传感器更新？"
      },
      "opts": [
        {
          "hu": "Megosztja a 21 000 bázis gázdíjat és az aláírás/fejléc L1 adat-költségét, drasztikusan olcsóbbá téve az frissítést",
          "en": "Amortizes 21,000 base gas and tx signature L1 DA bytes across all items",
          "zh": "将 21,000 基础 Gas 与交易签名 L1 数据费均摊给全部记录，大幅降本"
        },
        {
          "hu": "Kikapcsolja a biztonságot",
          "en": "Disables security",
          "zh": "关闭安全检查"
        },
        {
          "hu": "Nem működik L2-n",
          "en": "Doesn't work on L2",
          "zh": "L2 不支持"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig korlátozd a batch maximális hosszát (pl. `items.length <= 50`), hogy ne ütközzön blokk-gázlimitbe.",
        "en": "Always cap max batch size (e.g. `<= 50`) so transactions stay well under block gas limits.",
        "zh": "务必限制单批最大长度（如 `<= 50`），避免超出区块 Gas 上限。"
      }
    }
  },
  {
    "id": "etherscan-verify",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Forráskód-verifikáció és Reprodukálható Build",
      "en": "Source Verification & Deterministic Builds",
      "zh": "链上源码校验与确定性构建"
    },
    "summary": {
      "hu": "Hitelesítsd minden telepített szerződésedet `forge verify-contract`-tal (Sourcify + Etherscan), hogy bárki auditálhassa!",
      "en": "Verify every deployed contract on Sourcify & Etherscan via `forge verify-contract` for open auditability!",
      "zh": "用 `forge verify-contract` 在 Sourcify 与 Etherscan 上公开校验合约源码！"
    },
    "agenticNote": {
      "hu": "Egy hitelesítetlen bájtkódú szerződéssel felelős Web3 ágens NEM léphet interakcióba!",
      "en": "Responsible Web3 agents refuse to interact with unverified, opaque mainnet bytecode!",
      "zh": "负责任的 Web3 智能体拒绝与未经源码校验的黑盒合约交互！"
    },
    "code": "# Verify deployed contract against Sourcify & Etherscan:\n# forge verify-contract 0x7A21... src/WeatherOracle.sol:WeatherOracle --chain base --watch\n// Status: Pass - Verified (exact bytecode match)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "verify",
            "v": "Sourcify + Etherscan"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A pontos `foundry.toml` beállításokkal 100%-os bájtkód-egyezés érhető el.",
          "en": "Exact `foundry.toml` settings ensure 100% bytecode match on verification.",
          "zh": "精确的 `foundry.toml` 配置确保 100% 字节码完全匹配。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "audit",
            "v": "open & verifiable"
          }
        ],
        "out": [
          "Contract verified: ABI & source publicly inspectable"
        ],
        "explain": {
          "hu": "A nyilvános ABI lehetővé teszi az átlátható Web3 eszköz-integrációt.",
          "en": "Verified ABI unlocks transparent wallet previews and agent integrations.",
          "zh": "公开 ABI 让钱包交易预览与智能体集成透明可信。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért alapelv Web3-ban, hogy minden éles szerződés forráskódját verifikáljuk Etherscanen/Sourcify-on?",
        "en": "Why is verifying deployed contract source code on Etherscan/Sourcify a core Web3 norm?",
        "zh": "为什么在 Etherscan/Sourcify 上校验已部署合约源码是 Web3 核心准则？"
      },
      "opts": [
        {
          "hu": "Bizonyítja, hogy a láncra feltöltött bájtkód pontosan a publikus, auditált forráskódból fordult",
          "en": "Proves on-chain bytecode compiles identically from the public audited source code",
          "zh": "证明链上字节码与公开审计过的源码完全一致"
        },
        {
          "hu": "Kétszer gyorsabb lesz a lánc",
          "en": "Doubles chain speed",
          "zh": "让链速翻倍"
        },
        {
          "hu": "Eltünteti a gázdíjat",
          "en": "Removes gas fees",
          "zh": "免除 Gas 费"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Don't trust, verify — a kriptográfiai bájtkód-egyezés a Web3 bizalom alapja.",
        "en": "Don't trust, verify — cryptographic bytecode matching underpins Web3 trust.",
        "zh": "不要轻信，要验证——密码学字节码匹配是 Web3 信任基石。"
      }
    }
  },
  {
    "id": "commit-reveal",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Commit-Reveal séma (Rejtett ajánlatok / Orákulum)",
      "en": "Commit-Reveal Scheme (Front-Run Resistant)",
      "zh": "提交-揭示模式（Commit-Reveal 抗抢跑）"
    },
    "summary": {
      "hu": "Védj érzékeny on-chain beküldéseket kétlépcsős `commit(keccak256(val, salt))` -> `reveal(val, salt)` mechanizmussal!",
      "en": "Protect sensitive submissions from mempool copying via two-phase `commit(hash)` then `reveal(val, salt)`!",
      "zh": "通过两阶段 `commit(hash)` 与 `reveal(val, salt)` 防止内存池抄袭抢跑！"
    },
    "agenticNote": {
      "hu": "Az on-chain ágens aukciókban vagy fehérkalapos bug-bejelentéseknél a commit-reveal kizárja a mempool-lopást.",
      "en": "Prevents generalized front-runners from stealing agent bids or white-hat rescue transactions.",
      "zh": "彻底阻止广义抢跑机器人窃取智能体出价或白帽救援交易。"
    },
    "code": "mapping(address => bytes32) public commits;\nfunction commit(bytes32 h) external { commits[msg.sender] = h; }\nfunction reveal(int32 val, bytes32 salt) external view returns (bool) {\n    return keccak256(abi.encode(msg.sender, val, salt)) == commits[msg.sender];\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "phase1",
            "v": "commit(hash)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az 1. blokkban csak a vakított hash kerül láncra — senki nem látja `val` értékét.",
          "en": "Phase 1 publishes only a salted hash — nobody in the mempool sees `val`.",
          "zh": "第一阶段仅提交加盐哈希，内存池无法窥探原始值。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "phase2",
            "v": "msg.sender bound"
          }
        ],
        "out": [
          "Commit-reveal verified: front-runner cannot copy hash for another sender"
        ],
        "explain": {
          "hu": "A `msg.sender` belefoglalása a hash-be kizárja, hogy más ellopja és saját nevében beküldje!",
          "en": "Binding `msg.sender` into the commitment stops copycat front-runners!",
          "zh": "将 `msg.sender` 纳入承诺哈希，防止抢跑者照抄冒领！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos `msg.sender`-t is beleírni a `commit` hash-be (`keccak256(abi.encode(msg.sender, val, salt))`)?",
        "en": "Why include `msg.sender` inside the commit hash?",
        "zh": "为什么必须把 `msg.sender` 也算进 commit 哈希中？"
      },
      "opts": [
        {
          "hu": "Hogy egy mempool-megfigyelő ne tudja egyszerűen lemásolni a commit hash-edet és megelőzni a tranzakciódat",
          "en": "So a mempool observer cannot copy your commit hash and submit it from their own address first",
          "zh": "防止内存池监控者照抄你的哈希并用自己地址抢先提交"
        },
        {
          "hu": "Csak díszítés",
          "en": "Purely decorative",
          "zh": "仅装饰"
        },
        {
          "hu": "Csökkenti a hash hosszát",
          "en": "Shortens the hash",
          "zh": "缩短哈希"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig kösd a commitot `msg.sender`-hez és használj erős véletlen `salt`-ot!",
        "en": "Always bind commitments to `msg.sender` with high-entropy `salt`!",
        "zh": "承诺哈希务必绑定 `msg.sender` 与高熵随机 `salt`！"
      }
    }
  },
  {
    "id": "llm-abi-decoder",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "ABI & Tranzakció-dekódolás LLM Ágenseknek",
      "en": "ABI & Calldata Decoding for LLM Agents",
      "zh": "面向大模型智能体的 ABI 与 Calldata 解码"
    },
    "summary": {
      "hu": "Alakítsd át a nyers `0xa9059cbb...` hex bájtsorozatot emberi és LLM-olvasható függvénynévre + paraméterekre!",
      "en": "Decode opaque `0xa9059cbb...` hex calldata into verified function names and typed args before LLM reasoning!",
      "zh": "在送入大模型分析前，将晦涩的 `0xa9059cbb...` 十六进制解码为明确函数名与强类型参数！"
    },
    "agenticNote": {
      "hu": "A modell sosem találhatja ki fejből a nyers hex bájtokat — mindig determinisztikus ABI dekóderrel fordítsd le neki!",
      "en": "Never ask an LLM to eyeball raw hex calldata — always decode deterministically with the verified ABI first!",
      "zh": "绝不让大模型肉眼猜十六进制 Calldata——务必先用经验证 ABI 确定性解码！"
    },
    "code": "// Raw calldata: 0x3a2b1c... (opaque to LLMs)\n// Deterministic ABI decode ->\n// fn: updateReading(bytes32 id=\"Hill\", int32 tempC=0, bool isOnline=true)\n// Risk classification: STATE_WRITE (owner-only oracle update)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "decoded",
            "v": "updateReading('Hill', 0, true)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 4 bájtos szelektor + ABI pontosan visszaadja a nevet, `0°C` értéket és `isOnline=true` jelzőt.",
          "en": "4-byte selector + ABI recovers exact function name, `0°C`, and `isOnline=true`.",
          "zh": "4 字节选择器加 ABI 精确还原函数名、`0°C` 与 `isOnline=true`。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "policy",
            "v": "typed summary"
          }
        ],
        "out": [
          "Decoded tx safely -> LLM audit summary ready"
        ],
        "explain": {
          "hu": "Így az ágens megbízhatóan tudja elmagyarázni és jóváhagyásra előkészíteni a tranzakciót.",
          "en": "Enables accurate human-readable tx explanations and policy checks.",
          "zh": "支持精准的人类可读交易解释与策略审查。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes nyers hex calldata-t közvetlenül LLM-mel értelmeztetni aláírás előtt?",
        "en": "Why is asking an LLM to interpret raw hex calldata directly before signing dangerous?",
        "zh": "签名前直接让大模型肉眼解读原始十六进制 Calldata 有何危险？"
      },
      "opts": [
        {
          "hu": "Az LLM könnyen hallucinál címeket, tizedesjegyeket (wei vs ETH) és szelektorokat — determinisztikus ABI dekóder kötelező!",
          "en": "LLMs easily hallucinate addresses, decimals (wei vs ETH), and selectors — deterministic ABI decoding is mandatory!",
          "zh": "大模型极易幻觉地址、精度（wei 对比 ETH）与选择器——必须先做确定性 ABI 解码！"
        },
        {
          "hu": "Túl rövid a hex",
          "en": "Hex is too short",
          "zh": "十六进制太短"
        },
        {
          "hu": "Nem működik JSON-ban",
          "en": "Doesn't fit in JSON",
          "zh": "放不进 JSON"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Determinisztikus ABI dekódolás + state-diff szimuláció = biztonságos AI Web3 UX.",
        "en": "Deterministic ABI decoding plus state-diff simulation makes Web3 AI UX safe.",
        "zh": "确定性 ABI 解码搭配状态变更仿真才能打造安全的 Web3 AI 体验。"
      }
    }
  },
  {
    "id": "llm-audit-prompts",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált Okosszerződés Audit-Triage Sablon",
      "en": "Structured Smart Contract Audit Triage",
      "zh": "结构化智能合约安全审计分诊"
    },
    "summary": {
      "hu": "Kombináld a Slither statikus találatokat és a Foundry PoC tesztkövetelményt, hogy kiszűrd a hamis pozitív AI auditokat!",
      "en": "Require every AI audit finding to include a failing Foundry PoC test to eliminate false positives!",
      "zh": "要求每条 AI 审计结论必须附带可复现的 Foundry PoC 测试，彻底剔除误报！"
    },
    "agenticNote": {
      "hu": "'No PoC, no High finding' — a Foundry fordító és tesztfuttató bizonyítja, valódi-e az AI által talált sebezhetőség!",
      "en": "'No Foundry PoC, no High finding' — let `forge test` prove whether an AI finding is real!",
      "zh": "“无 PoC 不定高危”——让 `forge test` 确定性验证 AI 发现的漏洞是否真实可利用！"
    },
    "code": "// Verified AI Finding Contract:\n// 1. Slither / LLM hypothesizes: reentrancy in withdraw()\n// 2. Agent writes Foundry test: testExploit_Reentrancy()\n// 3. forge test --match-test testExploit_Reentrancy -> PASS confirms real bug!",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "hypothesis",
            "v": "withdraw() CEI"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az AI hipotézis önmagában még csak jelölt — nem igazolt sebezhetőség.",
          "en": "An LLM claim alone is only a hypothesis until proven executable.",
          "zh": "大模型单独提出的怀疑仅是假设，必须经过可执行验证。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "proof",
            "v": "Foundry PoC"
          }
        ],
        "out": [
          "PoC verified by forge test -> Confirmed High Finding (0 false positives)"
        ],
        "explain": {
          "hu": "A futtatható Foundry PoC 95%-kal csökkenti az audit-zajt!",
          "en": "Executable Foundry PoCs eliminate ~95% of AI audit noise!",
          "zh": "可执行 Foundry PoC 消除 95% 的 AI 审计噪音！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan szűrheted ki a legmegbízhatóbban az LLM okosszerződés-auditor hamis riasztásait?",
        "en": "What is the most reliable way to filter false positives from an LLM smart-contract auditor?",
        "zh": "过滤大模型智能合约审计误报最可靠的方法是什么？"
      },
      "opts": [
        {
          "hu": "Követelj meg minden magas súlyosságú találathoz egy futtatható Foundry `forge test` PoC reprodukciót",
          "en": "Require an executable Foundry `forge test` proof-of-concept reproducing every High finding",
          "zh": "要求每条高危结论都提供可运行复现的 Foundry `forge test` PoC"
        },
        {
          "hu": "Fogadj el minden találatot vakon",
          "en": "Accept every claim blindly",
          "zh": "全部盲信"
        },
        {
          "hu": "Kérdezd meg még egyszer szövegesen",
          "en": "Ask the LLM if it's sure",
          "zh": "口头再问一遍"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Foundry EVM végrehajtás az abszolút igazságforrás.",
        "en": "Live EVM execution inside Foundry is the ultimate ground truth.",
        "zh": "Foundry 内的真实 EVM 执行是终极事实检验标准。"
      }
    }
  },
  {
    "id": "llm-eval-solidity",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Web3 Eval Harness: Fordítás + Teszt + Slither Pontozás",
      "en": "Web3 Eval Harness: Compile + Test + Slither",
      "zh": "Web3 评测基准：编译 + 测试 + Slither 评分"
    },
    "summary": {
      "hu": "Mérd a Solidity generáló ágensek minőségét 3 kapuval: `forge build`, `forge test` (fuzzinggal) és `slither --fail-high`.",
      "en": "Benchmark Solidity coding agents on 3 hard gates: `forge build`, `forge test` (with fuzzing), and `slither --fail-high`.",
      "zh": "用三道硬门禁评测 Solidity 编程智能体：`forge build`、`forge test`（含模糊测试）与 `slither --fail-high`。"
    },
    "agenticNote": {
      "hu": "Egy szerződés, amely lefordul, de elbukik a reentrancy vagy `0°C` vs `isOnline=false` fuzz teszten, 0 pontot kap!",
      "en": "A contract that compiles yet fails reentrancy or `0°C` vs `isOnline=false` fuzzing scores zero!",
      "zh": "能编译却未通过重入或 `0°C` 对比 `isOnline=false` 模糊测试的合约直接判零分！"
    },
    "code": "// Eval Scorecard for Candidate Patch:\n// [1/3] forge build                   -> PASS\n// [2/3] forge test --fuzz-runs 1000   -> PASS (18/18)\n// [3/3] slither . --fail-high         -> PASS (0 High)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "compile",
            "v": "solc 0.8.28 OK"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Szintaxis, típusok és bájtkód-méret (<24KB EIP-170) ellenőrzése.",
          "en": "Verifies syntax, types, and EIP-170 24KB bytecode size limit.",
          "zh": "校验语法、类型与 EIP-170 24KB 字节码大小上限。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "score",
            "v": "3/3 GREEN"
          }
        ],
        "out": [
          "Web3 Eval Verdict: 3/3 gates passed (production grade)"
        ],
        "explain": {
          "hu": "Mindhárom kapu együttes zöld státusza igazolja az éles minőséget.",
          "en": "All three gates green together certify production-grade Solidity.",
          "zh": "三道门禁全部通过方证明达到生产级合约质量。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 3 determinisztikus kapunak kell átmennie egy AI által írt Solidity szerződésnek?",
        "en": "Which 3 deterministic gates should grade every AI-authored Solidity contract?",
        "zh": "AI 编写的 Solidity 合约必须通过哪 3 道确定性门禁？"
      },
      "opts": [
        {
          "hu": "`forge build` + `forge test` (unit/fuzz/invariant) + `slither` biztonsági szkennelés",
          "en": "`forge build` + `forge test` (unit/fuzz/invariant) + `slither` static security scan",
          "zh": "`forge build` + `forge test`（单测/模糊/不变量）+ `slither` 静态安全扫描"
        },
        {
          "hu": "Csak sorhossz-ellenőrzés",
          "en": "Line-length check only",
          "zh": "仅查行宽"
        },
        {
          "hu": "Csak README ellenőrzés",
          "en": "README check only",
          "zh": "仅查 README"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Web3 világban a hibás kód visszafordíthatatlan pénzvesztést okoz — a 3-kapus eval kötelező.",
        "en": "On-chain bugs are irreversible — 3-gate deterministic evaluation is non-negotiable.",
        "zh": "链上代码一旦部署不可逆转，三道确定性门禁不可或缺。"
      }
    }
  },
  {
    "id": "weather-1-struct",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 1: `WeatherOracle` Packed Struct (`isOnline=false` vs `0°C`)",
      "en": "Weather 1: `WeatherOracle` Struct (`isOnline=false` vs `0°C`)",
      "zh": "气象站 1：`WeatherOracle` 结构体（`isOnline=false` 对比 `0°C`）"
    },
    "summary": {
      "hu": "Tervezd meg az 1-slotos `Reading` structot `int32 tempC`, `uint64 updatedAt` és `bool isOnline` mezőkkel!",
      "en": "Design a 1-slot `Reading` struct with `int32 tempC`, `uint64 updatedAt`, and explicit `bool isOnline`!",
      "zh": "设计单槽 `Reading` 结构体：`int32 tempC`、`uint64 updatedAt` 与显式 `bool isOnline`！"
    },
    "agenticNote": {
      "hu": "Az EVM üres slotja `(0, 0, false)` — így a valódi `0°C` `(0, ts, true)` 100%-osan elkülönül tőle!",
      "en": "Empty EVM storage reads `(0, 0, false)` — completely distinct from freezing `(0, ts, true)`!",
      "zh": "空 EVM 存储槽读作 `(0, 0, false)`，与真实冰点 `(0, ts, true)` 100% 彻底分离！"
    },
    "code": "struct Reading {\n    int32 tempC;      // signed Celsius (supports -7, 0, +40)\n    uint64 updatedAt; // unix timestamp\n    bool isOnline;    // false = offline (never confuse with 0C!)\n}\nmapping(bytes32 => Reading) public readings;",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "slot",
            "v": "1 packed slot (13B)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindhárom mező elfér egyetlen 32-bájtos storage slotban!",
          "en": "All three fields pack neatly into one 32-byte storage slot!",
          "zh": "三个字段紧凑打包在单个 32 字节存储槽中！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "default",
            "v": "tempC=0, isOnline=false"
          }
        ],
        "out": [
          "WeatherOracle storage layout: 1 slot per station"
        ],
        "explain": {
          "hu": "Nem regisztrált vagy offline állomásnál `isOnline` garantáltan `false`.",
          "en": "Unset or offline stations deterministically report `isOnline == false`.",
          "zh": "未注册或离线站点确定性返回 `isOnline == false`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi különbözteti meg a `0°C`-os online állomást a nem inicializált EVM storage slottól?",
        "en": "What distinguishes a live `0°C` station from an uninitialized EVM storage slot?",
        "zh": "如何区分真实 `0°C` 在线站点与未初始化的 EVM 存储槽？"
      },
      "opts": [
        {
          "hu": "A `bool isOnline` mező (`true` vs `false`), valamint a nem-nulla `updatedAt` időbélyeg",
          "en": "The explicit `bool isOnline` flag (`true` vs `false`) plus non-zero `updatedAt`",
          "zh": "显式 `bool isOnline` 标志（`true` 对比 `false`）及非零 `updatedAt` 时间戳"
        },
        {
          "hu": "A `tempC` értéke",
          "en": "The `tempC` value alone",
          "zh": "仅凭 `tempC` 数值"
        },
        {
          "hu": "Semmi",
          "en": "Nothing",
          "zh": "无法区分"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "EVM-ben sose használj `0`-t hiányzó érték jelölésére numerikus orákulumnál!",
        "en": "Never use `0` as a missing sentinel in numeric EVM oracles!",
        "zh": "在 EVM 数值预言机中绝不用 `0` 充当缺失哨兵！"
      }
    }
  },
  {
    "id": "weather-2-update",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 2: Védett frissítés és offline jelölés",
      "en": "Weather 2: Guarded Updates & Offline Flagging",
      "zh": "气象站 2：受保护上报与离线标记"
    },
    "summary": {
      "hu": "Írj `onlyOwner` + tartomány-ellenőrzött `updateReading` és `setOffline` függvényeket esemény-kibocsátással.",
      "en": "Implement `onlyOwner` range-checked `updateReading` and `setOffline` functions with indexed events.",
      "zh": "实现带 `onlyOwner` 与范围校验的 `updateReading` 和 `setOffline` 并触发索引事件。"
    },
    "agenticNote": {
      "hu": "Az `setOffline(id)` `isOnline = false`-ra állítja az állomást, hogy téli fagyban se zavarjon be a legmelegebb keresésbe.",
      "en": "`setOffline(id)` sets `isOnline = false` so dead sensors never pollute cold-snap rankings.",
      "zh": "`setOffline(id)` 将站点置为 `isOnline = false`，确保寒潮排序不受离线污染。"
    },
    "code": "function updateReading(bytes32 id, int32 tempC, bool isOnline) external onlyOwner {\n    if (isOnline && (tempC < -90 || tempC > 60)) revert OutOfBounds(tempC);\n    readings[id] = Reading({ tempC: isOnline ? tempC : int32(0), updatedAt: uint64(block.timestamp), isOnline: isOnline });\n    emit ReadingUpdated(id, tempC, isOnline);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "bounds",
            "v": "[-90, 60]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Fizikai határérték-ellenőrzés megállítja a sérült orákulum-adatokat.",
          "en": "Physical sanity bounds reject corrupt oracle submissions.",
          "zh": "物理边界校验拒绝异常预言机上报。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "SSTORE",
            "v": "1 slot write"
          }
        ],
        "out": [
          "emit ReadingUpdated(Hill, 0, true)"
        ],
        "explain": {
          "hu": "Egyetlen 1-slotos `SSTORE` + indexed `ReadingUpdated` esemény.",
          "en": "Single-slot `SSTORE` plus indexed `ReadingUpdated` event.",
          "zh": "单槽 `SSTORE` 写入并触发索引事件。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jó, hogy `isOnline == false` esetén `tempC`-t 0-ra nullázzuk, miközben `isOnline` marad az igazságforrás?",
        "en": "Why is setting `isOnline = false` safe even if `tempC` stores `0`?",
        "zh": "为什么在 `isOnline = false` 时把 `tempC` 置 0 依然完全安全？"
      },
      "opts": [
        {
          "hu": "Mert minden olvasó kód előbb az `if (!r.isOnline) continue;` ellenőrzést futtatja, sose a `tempC`-ből következtet!",
          "en": "Because every reader checks `if (!r.isOnline) continue;` first and never infers status from `tempC`!",
          "zh": "因为所有读取逻辑都先执行 `if (!r.isOnline) continue;`，绝不凭 `tempC` 猜测在线状态！"
        },
        {
          "hu": "Mert `0` a legmelegebb",
          "en": "Because 0 is warmest",
          "zh": "因为 0 最暖"
        },
        {
          "hu": "Mert az EVM nem ismeri a `false`-t",
          "en": "EVM has no `false`",
          "zh": "EVM 没有 `false`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az explicit `bool isOnline` garantálja az egyértelműséget minden esetben.",
        "en": "Explicit `bool isOnline` keeps state semantics airtight.",
        "zh": "显式 `bool isOnline` 令状态语义滴水不漏。"
      }
    }
  },
  {
    "id": "weather-3-warmest",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 3: On-chain `warmest()` fagyhullámban (`-7`, `-2`, offline)",
      "en": "Weather 3: On-Chain `warmest()` in a Cold Snap",
      "zh": "气象站 3：寒潮中的链上 `warmest()` 算法"
    },
    "summary": {
      "hu": "Keresd meg a legmelegebb aktív állomást `bool found = false` zászlóval — SOHA ne inicializáld `bestTemp = 0`-ra!",
      "en": "Find the warmest online station using `bool found = false` — NEVER seed `bestTemp = 0`!",
      "zh": "用 `bool found = false` 追踪最暖在线站——绝不把 `bestTemp` 初始化为 `0`！"
    },
    "agenticNote": {
      "hu": "`!found || r.tempC > bestTemp` pontosan működik fagyhullámban (`-7`, `-2`) és `0°C` esetén is!",
      "en": "`!found || r.tempC > bestTemp` handles cold snaps (`-7`, `-2`) and `0°C` identically cleanly!",
      "zh": "`!found || r.tempC > bestTemp` 完美处理寒潮零下温度与 `0°C`！"
    },
    "code": "function warmest() external view returns (bool found, bytes32 bestId, int32 bestTemp) {\n    for (uint256 i; i < stationIds.length; ++i) {\n        Reading memory r = readings[stationIds[i]];\n        if (!r.isOnline) continue;\n        if (!found || r.tempC > bestTemp) {\n            found = true; bestId = stationIds[i]; bestTemp = r.tempC;\n        }\n    }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "skip",
            "v": "!r.isOnline"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kikapcsolt `Lake (isOnline=false)` azonnal átugrásra kerül!",
          "en": "Offline `Lake (isOnline=false)` is skipped immediately!",
          "zh": "离线 `Lake (isOnline=false)` 被立即跳过！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "init",
            "v": "!found seeds first"
          }
        ],
        "out": [
          "warmest([-7, -2, offline]) -> (true, 'Park', -2)"
        ],
        "explain": {
          "hu": "Az első online mérés (`-7`) állítja be `bestTemp`-et, majd `-2 > -7` átveszi a vezetést!",
          "en": "First online station (`-7`) seeds `bestTemp`, then `-2 > -7` wins cleanly!",
          "zh": "首个在线站（`-7`）初始化 `bestTemp`，随后 `-2 > -7` 准确胜出！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történne `bestTemp = 0` kezdeti értékkel és `found` zászló nélkül a `(-7, -2, offline)` bemeneten?",
        "en": "What bug occurs if you omit `found` and initialize `bestTemp = 0` on `(-7, -2, offline)`?",
        "zh": "若省去 `found` 并将 `bestTemp` 初始化为 `0`，在 `(-7, -2, offline)` 上会出什么错？"
      },
      "opts": [
        {
          "hu": "Sem `-7 > 0`, sem `-2 > 0` nem teljesül, így hamis `(0x0, 0)` eredményt adna!",
          "en": "Neither `-7 > 0` nor `-2 > 0` holds, returning a bogus empty `(0x0, 0)` result!",
          "zh": "`-7 > 0` 与 `-2 > 0` 都不成立，错误返回虚假的 `(0x0, 0)`！"
        },
        {
          "hu": "`Park (-2)` nyerne",
          "en": "`Park (-2)` would win",
          "zh": "`Park (-2)` 会赢"
        },
        {
          "hu": "Elfogynának a gázok",
          "en": "Runs out of gas",
          "zh": "Gas 耗尽"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az explicit `bool found` (és a visszatérési tuple első eleme) minden hőmérsékleten hibátlan.",
        "en": "Explicit `bool found` guarantees correctness across all `int32` temperatures.",
        "zh": "显式 `bool found` 在整个 `int32` 温度范围内 100% 正确。"
      }
    }
  },
  {
    "id": "weather-4-ties",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 4: Döntetlen & Frissesség-szűrés",
      "en": "Weather 4: Deterministic Ties & Freshness Filter",
      "zh": "气象站 4：确定性平局与新鲜度过滤"
    },
    "summary": {
      "hu": "Kombináld `r.isOnline` és `block.timestamp - r.updatedAt <= MAX_AGE` feltételeket, hogy elavult szenzor se nyerhessen!",
      "en": "Require both `r.isOnline` AND `block.timestamp - r.updatedAt <= MAX_AGE` so stale sensors cannot win!",
      "zh": "同时校验 `r.isOnline` 与 `block.timestamp - r.updatedAt <= MAX_AGE`，防止陈旧数据胜出！"
    },
    "agenticNote": {
      "hu": "Szigorú `>` összehasonlítással döntetlennél determinisztikusan az első regisztrált állomás nyer.",
      "en": "Strict `>` breaks ties deterministically in favor of the first registered station.",
      "zh": "严格 `>` 在平局时确定性保留首个注册站点。"
    },
    "code": "function isLive(Reading memory r) internal view returns (bool) {\n    return r.isOnline && (block.timestamp - r.updatedAt <= MAX_AGE);\n}\n// Strict > keeps first station on tie (Hill=18, Park=18 -> Hill)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "live",
            "v": "isOnline && fresh"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha egy szenzor 1 órája nem jelentkezett, automatikusan offline-nak számít.",
          "en": "A sensor silent past `MAX_AGE` is treated as offline automatically.",
          "zh": "超过 `MAX_AGE` 未上报的传感器自动视为离线。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "tie",
            "v": "Hill (18C)"
          }
        ],
        "out": [
          "Tie (18, 18, 12) -> deterministic winner: Hill (18C)"
        ],
        "explain": {
          "hu": "Foundry `vm.warp(block.timestamp + 2 hours)` teszttel igazolható a lejárat.",
          "en": "Easily verified with `vm.warp(block.timestamp + 2 hours)` in Foundry.",
          "zh": "在 Foundry 中用 `vm.warp` 轻松验证超时失效。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik Foundry cheatcode-dal teszteled, hogy a 2 órás mérés elavultként kiszűrődik?",
        "en": "Which Foundry cheatcode lets you test that a 2-hour-old reading expires?",
        "zh": "用哪个 Foundry 作弊码测试 2 小时前的读数自动过期？"
      },
      "opts": [
        {
          "hu": "`vm.warp(block.timestamp + 2 hours)`",
          "en": "`vm.warp(block.timestamp + 2 hours)`",
          "zh": "`vm.warp(block.timestamp + 2 hours)`"
        },
        {
          "hu": "`vm.prank(address(0))`",
          "en": "`vm.prank(address(0))`",
          "zh": "`vm.prank(address(0))`"
        },
        {
          "hu": "`vm.deal(msg.sender, 1 ether)`",
          "en": "`vm.deal(msg.sender, 1 ether)`",
          "zh": "`vm.deal(msg.sender, 1 ether)`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`vm.warp` beállítja az EVM `block.timestamp` értékét tetszőleges időpontra.",
        "en": "`vm.warp` sets `block.timestamp` deterministically for time-dependent tests.",
        "zh": "`vm.warp` 可精确设定 `block.timestamp` 测试时间逻辑。"
      }
    }
  },
  {
    "id": "weather-5-outage",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 5: Teljes kimaradás (`hasData=false`) kezelése",
      "en": "Weather 5: Total Outage (`hasData=false`) Contract",
      "zh": "气象站 5：全站离线（`hasData=false`）契约"
    },
    "summary": {
      "hu": "Teljes szenzor-kimaradásnál `warmest()` térjen vissza `(false, bytes32(0), 0)` tuple-lel — sose higgye a hívó `0°C`-nak!",
      "en": "On total outage, `warmest()` returns `(false, bytes32(0), 0)` so callers check `hasData` before reading `tempC`!",
      "zh": "全站离线时 `warmest()` 返回 `(false, bytes32(0), 0)`，调用方必须先检查 `hasData`！"
    },
    "agenticNote": {
      "hu": "Egy downstream DeFi/biztosítási szerződés `if (!hasData) revert TotalOutage();` sorral védi a kifizetéseket!",
      "en": "Downstream DeFi/insurance contracts guard payouts cleanly with `if (!hasData) revert TotalOutage();`!",
      "zh": "下游保险或 DeFi 合约用 `if (!hasData) revert TotalOutage();` 保护资金结算！"
    },
    "code": "error TotalOutage();\nfunction requireWarmest() external view returns (bytes32 id, int32 tempC) {\n    bool ok;\n    (ok, id, tempC) = oracle.warmest();\n    if (!ok) revert TotalOutage();\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "hasData",
            "v": "false"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `warmest()` view függvény nem revertel, így frontendek is könnyen megjelenítik az outage állapotot.",
          "en": "View `warmest()` returns `false` cleanly for frontends without reverting.",
          "zh": "只读 `warmest()` 返回 `false` 便于前端优雅展示离线态。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "consumer",
            "v": "revert TotalOutage()"
          }
        ],
        "out": [
          "Total outage -> view returns (false, 0x0, 0); settlement reverts TotalOutage()"
        ],
        "explain": {
          "hu": "Pénzügyi elszámolásnál viszont az explicit `revert TotalOutage()` megállítja a hibás kifizetést!",
          "en": "Financial settlement consumers revert safely with `TotalOutage()`!",
          "zh": "涉及资金结算的调用方则安全触发 `TotalOutage()` 回滚！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös a `(bool hasData, bytes32 id, int32 tempC)` visszatérési tuple a `WeatherOracle.warmest()` függvényen?",
        "en": "Why return `(bool hasData, bytes32 id, int32 tempC)` from `WeatherOracle.warmest()`?",
        "zh": "为什么 `WeatherOracle.warmest()` 返回 `(bool hasData, bytes32 id, int32 tempC)` 元组？"
      },
      "opts": [
        {
          "hu": "Explicit különválasztja a teljes kimaradást (`hasData=false`) a valódi `0°C` nyertestől (`hasData=true, tempC=0`)",
          "en": "Explicitly distinguishes total outage (`hasData=false`) from a real `0°C` winner (`hasData=true, tempC=0`)",
          "zh": "明确区分全站离线（`hasData=false`）与真实 `0°C` 胜出（`hasData=true, tempC=0`）"
        },
        {
          "hu": "Kevesebb bájtkód",
          "en": "Less bytecode",
          "zh": "更少字节码"
        },
        {
          "hu": "Mert a Solidity nem tud 1 értéket visszaadni",
          "en": "Solidity can't return 1 value",
          "zh": "不能返回单值"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden fogyasztó (dashboard, ágens, biztosítási szerződés) pontosan tudja, van-e érvényes adat.",
        "en": "Every consumer (UI, agent, settlement contract) knows unambiguously whether valid data exists.",
        "zh": "所有调用方都能无歧义获知数据是否有效。"
      }
    }
  },
  {
    "id": "weather-6-capstone",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 6: Teljes `src/WeatherOracle.sol` (Capstone)",
      "en": "Weather 6: Build `src/WeatherOracle.sol` (Capstone)",
      "zh": "气象站 6：构建完整 `src/WeatherOracle.sol`（综合实战）"
    },
    "summary": {
      "hu": "Állítsd össze a teljes 1-slotos, `onlyOwner`, `isOnline=false` vs `0°C` biztonságú on-chain `WeatherOracle.sol` szerződést Foundry fuzz tesztekkel!",
      "en": "Assemble the full 1-slot `WeatherOracle.sol` handling `isOnline=false` vs `0°C`, cold snaps, and total outages cleanly!",
      "zh": "整合单槽紧凑存储的 `src/WeatherOracle.sol`，用 `isOnline=false` 严格区分离线与 `0°C` 并通过 Foundry 模糊测试！"
    },
    "agenticNote": {
      "hu": "Futtasd: `forge build && forge test -vvv` — minden teszt és 1000-es fuzz futás zöld!",
      "en": "Verify with `forge build && forge test -vvv` — unit tests and 1,000-run fuzzing green!",
      "zh": "运行 `forge build && forge test -vvv` 校验全部单测与 1000 轮模糊测试！"
    },
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.28;\ncontract WeatherOracle {\n    struct Reading { int32 tempC; uint64 updatedAt; bool isOnline; }\n    address public immutable OWNER;\n    bytes32[] public stationIds;\n    mapping(bytes32 => Reading) public readings;\n    error Unauthorized(); error OutOfBounds(int32 tempC);\n    constructor() { OWNER = msg.sender; }\n    function update(bytes32 id, int32 tempC, bool isOnline) external {\n        if (msg.sender != OWNER) revert Unauthorized();\n        if (isOnline && (tempC < -90 || tempC > 60)) revert OutOfBounds(tempC);\n        if (readings[id].updatedAt == 0) stationIds.push(id);\n        readings[id] = Reading(isOnline ? tempC : int32(0), uint64(block.timestamp), isOnline);\n    }\n    function warmest() external view returns (bool found, bytes32 bestId, int32 bestTemp) {\n        for (uint256 i; i < stationIds.length; ++i) {\n            Reading memory r = readings[stationIds[i]];\n            if (!r.isOnline) continue;\n            if (!found || r.tempC > bestTemp) { found = true; bestId = stationIds[i]; bestTemp = r.tempC; }\n        }\n    }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "Reading",
            "v": "1 slot (int32+uint64+bool)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "1-slotos pakolt struct explicit `bool isOnline` mezővel.",
          "en": "1-slot packed struct with explicit `bool isOnline` guard.",
          "zh": "单槽打包结构体配备显式 `bool isOnline` 标志。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "guards",
            "v": "OWNER + [-90..60]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak az `OWNER` frissíthet, fizikai határérték-ellenőrzéssel.",
          "en": "Only `OWNER` can update, with physical temperature bounds.",
          "zh": "仅 `OWNER` 可上报，并附带物理温度区间校验。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "verdict",
            "v": "0C beats -4C; offline skipped"
          }
        ],
        "out": [
          "forge test -vvv -> ColdSnap: Park(-2C) | ZeroVsOffline: Hill(0C) | Outage: found=false [PASS]"
        ],
        "explain": {
          "hu": "Mindhárom alap-invariáns (fagyhullám, `0°C` vs `isOnline=false`, teljes kimaradás) 100%-osan igazolt!",
          "en": "All three invariants (cold snap, `0°C` vs `isOnline=false`, total outage) proven via Foundry!",
          "zh": "寒潮、`0°C` 对比 `isOnline=false`、全站离线三大不变量经 Foundry 全部验证通过！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza `WeatherOracle.warmest()`, ha `Hill=(0, true)`, `Park=(-4, true)`, `Lake=(0, false)`?",
        "en": "What does `WeatherOracle.warmest()` return for `Hill=(0, true)`, `Park=(-4, true)`, `Lake=(0, false)`?",
        "zh": "当 `Hill=(0, true)`、`Park=(-4, true)`、`Lake=(0, false)` 时 `WeatherOracle.warmest()` 返回什么？"
      },
      "opts": [
        {
          "hu": "`(true, \"Hill\", 0)`",
          "en": "`(true, \"Hill\", 0)`",
          "zh": "`(true, \"Hill\", 0)`"
        },
        {
          "hu": "`(true, \"Lake\", 0)`",
          "en": "`(true, \"Lake\", 0)`",
          "zh": "`(true, \"Lake\", 0)`"
        },
        {
          "hu": "`(false, 0x0, 0)`",
          "en": "`(false, 0x0, 0)`",
          "zh": "`(false, 0x0, 0)`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`Hill` online és `0 > -4`, míg `Lake` (`isOnline=false`) kimarad!",
        "en": "`Hill` is online with `0 > -4`, while `Lake` (`isOnline=false`) is skipped!",
        "zh": "`Hill` 在线且 `0 > -4`，`Lake`（`isOnline=false`）被跳过！"
      }
    }
  },
  {
    "id": "agent-react-evm",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct EVM Tranzakció-Tervező & Szimulációs Hurok",
      "en": "ReAct EVM Tx Planner & Simulation Loop",
      "zh": "ReAct EVM 交易规划与预演循环"
    },
    "summary": {
      "hu": "Kötelezd a ReAct ágenst `eth_call` szimulációra és state-diff ellenőrzésre minden on-chain művelet előtt!",
      "en": "Force every ReAct agent step through `eth_call` simulation and state-diff checks before any broadcast!",
      "zh": "强制 ReAct 智能体在每步链上动作前经过 `eth_call` 预演与状态变更检查！"
    },
    "agenticNote": {
      "hu": "Soha ne adj nyers főkulcsot a ReAct huroknak — az ágens szimulált, policy-ellenőrzött intentet ad ki!",
      "en": "Never give a ReAct loop a raw root key — let it emit policy-checked intents verified by simulation!",
      "zh": "绝不将主私钥直接交给 ReAct 循环——智能体仅输出经预演与策略审核的交易意图！"
    },
    "code": "// ReAct Step 1: Read oracle state via Multicall3\n// ReAct Step 2: Simulate candidate tx via eth_call (Anvil fork)\n// ReAct Step 3: Assert state-diff <= dailyCap & slippage <= 0.5%\n// ReAct Step 4: Submit only if simulation == PASS (maxSteps=5)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "sim",
            "v": "Anvil eth_call"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden javasolt calldata helyi Anvil forkon lefut, mielőtt valódi gázt költene.",
          "en": "Every proposed calldata dry-runs on a local Anvil fork before spending gas.",
          "zh": "所有拟发 Calldata 先在本地 Anvil 分叉上干跑验证。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "policy",
            "v": "cap + slippage OK"
          }
        ],
        "out": [
          "ReAct EVM loop: simulation PASS, delta within daily cap"
        ],
        "explain": {
          "hu": "Ha a szimuláció revertel, a pontos custom error visszamegy a következő ReAct lépésbe.",
          "en": "Reverts feed the decoded custom error back into the next bounded ReAct turn.",
          "zh": "若仿真回滚，解码后的自定义错误回传给下一轮 ReAct。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a legfontosabb szabály, mielőtt egy ReAct Web3 ágens bármilyen on-chain tranzakciót beküldene?",
        "en": "What is the #1 rule before a ReAct Web3 agent submits any on-chain transaction?",
        "zh": "ReAct Web3 智能体提交任意链上交易前的第一铁律是什么？"
      },
      "opts": [
        {
          "hu": "Kötelező `eth_call` / Anvil fork szimuláció + ABI-dekódolt policy/cap ellenőrzés",
          "en": "Mandatory `eth_call` / Anvil fork simulation plus ABI-decoded policy & cap checks",
          "zh": "强制执行 `eth_call` / Anvil 分叉预演与 ABI 解码后的策略限额校验"
        },
        {
          "hu": "Küldje el azonnal max gázáron",
          "en": "Broadcast immediately at max gas",
          "zh": "直接最高 Gas 广播"
        },
        {
          "hu": "Kapcsolja ki a slippage ellenőrzést",
          "en": "Set slippage to 100%",
          "zh": "把滑点设为 100%"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A blokklánc-tranzakciók visszavonhatatlanok — az előszimuláció életmentő.",
        "en": "On-chain transactions are irreversible — pre-flight simulation is mandatory.",
        "zh": "链上交易不可撤销，交易前预演是保命防线。"
      }
    }
  },
  {
    "id": "agent-mcp-web3",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Web3 MCP RPC Bridge (Read-Only + Szimulációs Eszközök)",
      "en": "Web3 MCP RPC Bridge (Read-Only & Simulate)",
      "zh": "Web3 MCP RPC 桥接（只读查询与预演仿真）"
    },
    "summary": {
      "hu": "Tegyél elérhetővé biztonságos `evm_read_oracle` és `evm_simulate_tx` MCP eszközöket nyers kulcsok nélkül.",
      "en": "Expose typed `evm_read_oracle` and `evm_simulate_tx` MCP tools with zero private keys on the MCP host.",
      "zh": "暴露强类型的 `evm_read_oracle` 与 `evm_simulate_tx` MCP 工具，MCP 宿主零私钥。"
    },
    "agenticNote": {
      "hu": "A read + simulate szétválasztása az aláírástól (hardver / multisig / policy vault) megakadályozza a prompt-injekciós lopást!",
      "en": "Separating read/simulate MCP tools from policy-enforced signing stops prompt-injection drains!",
      "zh": "将只读/预演 MCP 工具与受策略约束的签名隔离，彻底阻断提示词注入盗币！"
    },
    "code": "// MCP Tool Registry (Web3 Bridge):\n// 1. evm_read_weather   -> view eth_call (WeatherOracle.warmest)\n// 2. evm_simulate_tx    -> Anvil fork dry-run + decoded custom errors\n// 3. evm_sign_raw_tx    -> DENIED (must go through AgentVault policy!)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "read",
            "v": "eth_call only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Tiszta, kulcsmentes on-chain olvasás és ABI dekódolás.",
          "en": "Keyless on-chain reads with deterministic ABI decoding.",
          "zh": "无私钥链上读取搭配确定性 ABI 解码。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "guard",
            "v": "no raw signing"
          }
        ],
        "out": [
          "Web3 MCP Bridge active: read & simulate enabled; raw key signing blocked"
        ],
        "explain": {
          "hu": "Nyers `eth_sendRawTransaction` kulccsal szigorúan tiltott MCP-ből!",
          "en": "Unrestricted raw signing is strictly forbidden inside the MCP server!",
          "zh": "MCP 服务器内严禁无约束的原始私钥签名！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért tilos egy általános Web3 MCP szerverbe korlátlan privát kulcsos `send_eth` eszközt tenni?",
        "en": "Why must you NEVER put an unrestricted private-key `send_eth` tool in a general MCP server?",
        "zh": "为什么绝不能在通用 Web3 MCP 服务器中放置无限制私钥 `send_eth` 工具？"
      },
      "opts": [
        {
          "hu": "Egyetlen prompt-injekció (pl. weboldalról vagy on-chain NFT metaadatból!) másodpercek alatt kiürítené a tárcát",
          "en": "One prompt injection (even from untrusted NFT/token metadata!) would drain the entire wallet instantly",
          "zh": "单次提示词注入（甚至来自恶意 NFT/代币元数据）即可秒级掏空整个钱包"
        },
        {
          "hu": "Mert az MCP nem ismeri a számokat",
          "en": "MCP doesn't support numbers",
          "zh": "MCP 不支持数字"
        },
        {
          "hu": "Lassítja az RPC-t",
          "en": "Slows down RPC",
          "zh": "拖慢 RPC"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj on-chain `AgentVault.sol` napi költési limitet és célcím-allowlistet!",
        "en": "Enforce on-chain daily spending caps and target allowlists via `AgentVault.sol`!",
        "zh": "必须通过链上 `AgentVault.sol` 强制每日限额与目标白名单！"
      }
    }
  },
  {
    "id": "agent-multi-treasury",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Több-ágens On-Chain Költségkeretek & Szerepkörök",
      "en": "Multi-Agent On-Chain Treasury Caps & Roles",
      "zh": "多智能体链上资金配额与角色隔离"
    },
    "summary": {
      "hu": "Adj minden AI ágensnek saját on-chain napi limitet (`dailyLimit`) és engedélyezett célcím-listát!",
      "en": "Assign each AI agent its own on-chain `dailyLimit` and target allowlist inside the treasury contract!",
      "zh": "在链上金库合约中为每个 AI 智能体配置独立的每日限额与目标合约白名单！"
    },
    "agenticNote": {
      "hu": "Így az ágensek nem tudják összejátszva sem túllépni a protokoll-szintű napi kincstári plafont.",
      "en": "Even if one sub-agent is compromised, on-chain caps bound maximum blast radius strictly.",
      "zh": "即使某个子智能体失陷，链上硬配额也将最大爆炸半径牢牢锁死。"
    },
    "code": "struct AgentPolicy { uint128 dailyCap; uint128 spentToday; uint64 windowStart; bool active; }\nmapping(address => AgentPolicy) public policies;\nerror DailyCapExceeded(uint256 requested, uint256 remaining);",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "policy",
            "v": "packed 1.5 slots"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden ágens címe külön napi kerettel, 24 órás gördülő ablakkal és `active` kapcsolóval rendelkezik.",
          "en": "Each agent address gets an isolated daily cap, 24h rolling window, and kill switch.",
          "zh": "每个智能体地址拥有独立日限额、24 小时窗口与紧急开关。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "enforcement",
            "v": "EVM consensus"
          }
        ],
        "out": [
          "On-chain cap enforced: agent-2 blocked at 0.50 ETH/day"
        ],
        "explain": {
          "hu": "A limitet maga az Ethereum EVM kényszeríti ki — off-chain bug vagy prompt-injekció sem kerülheti meg!",
          "en": "Enforced by EVM consensus — no off-chain bug or prompt injection can bypass it!",
          "zh": "由 EVM 共识层强制执行，任何链下漏洞或提示词注入都无法绕过！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb az on-chain `dailyCap` okosszerződésben, mint pusztán Python/TS ágenskódban?",
        "en": "Why enforce agent spending caps on-chain in Solidity rather than only in off-chain Python/TS code?",
        "zh": "为什么智能体支出上限必须写在链上 Solidity 合约中，而不能只写在链下 Python/TS 代码里？"
      },
      "opts": [
        {
          "hu": "Mert még kompromittált ágens-szerver vagy prompt-injekció esetén is kriptográfiailag megkerülhetetlen marad",
          "en": "Because even a compromised agent host or prompt injection cannot bypass EVM-enforced limits",
          "zh": "即使智能体服务器失陷或遭提示词注入，也无法绕过 EVM 共识层强制限额"
        },
        {
          "hu": "Kevesebb kód",
          "en": "Less code",
          "zh": "代码更少"
        },
        {
          "hu": "Ingyenes a gáz",
          "en": "Free gas",
          "zh": "免 Gas"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "On-chain policy enforcement a Web3 egyik legnagyobb előnye az AI ágensbiztonságban!",
        "en": "On-chain policy enforcement is Web3's killer feature for safe autonomous agents!",
        "zh": "链上策略强制执行是 Web3 赋能安全自主智能体的杀手级优势！"
      }
    }
  },
  {
    "id": "agent-self-heal-forge",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "`forge` & `slither` Önjavító Okosszerződés Hurok",
      "en": "`forge` & `slither` Self-Healing Solidity Loop",
      "zh": "`forge` 与 `slither` 驱动的自愈合约闭环"
    },
    "summary": {
      "hu": "Csatold vissza a `forge test -vvv` EVM hívásláncot és a `slither` JSON diagnosztikát egy korlátozott önjavító ciklusba!",
      "en": "Feed `forge test -vvv` EVM call traces and `slither` JSON findings into a bounded repair loop!",
      "zh": "将 `forge test -vvv` 调用追踪与 `slither` 诊断回传至有界自愈循环！"
    },
    "agenticNote": {
      "hu": "Minden ágens-javításnak 100%-ban át kell mennie `forge build && forge test -vvv` és fuzzing kapun!",
      "en": "Every patch must pass `forge build && forge test -vvv` including 1,000 fuzz runs!",
      "zh": "每次补丁都必须通过 `forge build && forge test -vvv` 及 1000 轮模糊测试！"
    },
    "code": "# Bounded Self-Healing Solidity Gate (max 3 iterations):\n# 1. forge build --sizes\n# 2. forge test -vvv --fuzz-runs 1000\n# 3. slither . --fail-high",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "step1",
            "v": "compile + 24KB size"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`--sizes` figyeli az EIP-170 24 KB-os bájtkód-korlátot is!",
          "en": "`--sizes` enforces the EIP-170 24KB contract size cap too!",
          "zh": "`--sizes` 同时监控 EIP-170 24KB 合约体积上限！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "step2+3",
            "v": "fuzz + slither GREEN"
          }
        ],
        "out": [
          "Self-healing loop converged on try 1: 18/18 tests + 0 High Slither"
        ],
        "explain": {
          "hu": "A pontos revert selector és stack trace alapján az ágens célzottan javítja a CEI vagy packing hibát.",
          "en": "Exact custom errors and traces let the agent fix CEI or packing bugs cleanly.",
          "zh": "精准的自定义错误与调用栈让智能体迅速修复 CEI 或打包缺陷。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ellenőriz a `forge build --sizes` opció a fordítás mellett?",
        "en": "What does `forge build --sizes` verify in addition to compilation?",
        "zh": "`forge build --sizes` 在编译之外还校验什么？"
      },
      "opts": [
        {
          "hu": "Hogy minden szerződés bájtkódja a 24 576 bájtos EIP-170 főhálózati limit alatt marad-e",
          "en": "That every deployable contract stays under the 24,576-byte EIP-170 mainnet size limit",
          "zh": "确保每个待部署合约的字节码不超过 24,576 字节的 EIP-170 主网上限"
        },
        {
          "hu": "A git repó méretét",
          "en": "Git repo size",
          "zh": "Git 仓库大小"
        },
        {
          "hu": "A PNG fájlokat",
          "en": "PNG sizes",
          "zh": "图片大小"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "24 KB feletti szerződés nem telepíthető Ethereum főhálózatra!",
        "en": "Contracts exceeding 24KB fail to deploy on Ethereum mainnet!",
        "zh": "超过 24KB 的合约无法部署到以太坊主网！"
      }
    }
  },
  {
    "id": "agent-rag-audits",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Audit-Finding Vector RAG & EVM Trace Telemetria",
      "en": "[PRO] Local Audit-Finding RAG & EVM Trace Telemetry",
      "zh": "[PRO] 本地漏洞知识库 RAG 与 EVM 追踪遥测"
    },
    "summary": {
      "hu": "Indexelj korábbi Solodit/audit jelentéseket (CEI, ERC-4626 infláció, orákulum-elavulás) lokálisan és párosítsd az új szerződés AST-jével!",
      "en": "Index curated past audit postmortems (CEI, ERC-4626 inflation, stale oracles) locally and match against new contract ASTs!",
      "zh": "在本地索引经典历史审计漏洞库（CEI、ERC-4626 膨胀、预言机过期）并与新合约 AST 精准匹配！"
    },
    "agenticNote": {
      "hu": "A privát, még nem publikált szerződéskódod sosem hagyja el a céges gépet — a RAG + Foundry PoC teljesen lokálisan fut!",
      "en": "Pre-launch confidential Solidity code stays 100% local while RAG retrieves historical exploit patterns!",
      "zh": "上线前机密合约源码完全不出内网，本地 RAG 召回历史攻击模式并生成 PoC！"
    },
    "code": "// Local Audit RAG Match -> Pattern: \"EVM Default-Zero Oracle\"\n// Similarity: 0.96 | Historical Loss Class: Stale/Zero Price Feed\n// Verification: Auto-generate Foundry test testFuzz_ZeroVsOffline()",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "rag",
            "v": "local Solodit index"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A helyi vektor-index azonnal felismeri a `mapping(bytes32 => int256)` 0-vs-offline mintát.",
          "en": "Local vector store flags `mapping(bytes32 => int256)` zero-vs-offline risk immediately.",
          "zh": "本地向量库瞬间识别 `mapping(bytes32 => int256)` 零值混淆风险。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "poc",
            "v": "Foundry generated"
          }
        ],
        "out": [
          "Audit RAG hit (0.96) -> Foundry PoC confirmed & patched in 4.1s"
        ],
        "explain": {
          "hu": "Minden RAG-találathoz csatolt telemetria (találati pontosság, igazolt PoC arány) mérhetővé teszi az auditort.",
          "en": "Telemetry tracks retrieval hit-rate and PoC confirmation rate.",
          "zh": "遥测追踪召回命中率与 PoC 实证确认率。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes lokálisan futtatni az Audit-Finding Vector RAG rendszert megjelenés előtti szerződéseken?",
        "en": "Why run an Audit-Finding Vector RAG locally for pre-launch smart contracts?",
        "zh": "为什么对未上线合约应本地运行漏洞知识库 RAG？"
      },
      "opts": [
        {
          "hu": "A még nem auditált, élesítés előtti forráskód nem szivároghat ki harmadik fél felé (zero-day védelem)",
          "en": "Keeps unaudited pre-launch source code confidential so zero-day flaws cannot leak externally",
          "zh": "确保未审计的待上线源码严格保密，防止零日漏洞外泄"
        },
        {
          "hu": "Gyorsabb a blokkidő",
          "en": "Faster block time",
          "zh": "加快出块"
        },
        {
          "hu": "Olcsóbb az ETH",
          "en": "Cheaper ETH",
          "zh": "ETH 更便宜"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A megjelenés előtti okosszerződés-biztonságban az adatszuverenitás kritikus.",
        "en": "Code confidentiality prior to mainnet launch is vital in Web3 security.",
        "zh": "主网上线前的代码保密是 Web3 安全的生命线。"
      }
    }
  },
  {
    "id": "agent-zero-trust-vault",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust `src/AgentVault.sol` Költési Limit & Célcím Homokozó",
      "en": "[PRO] Zero-Trust `src/AgentVault.sol` Spending Cap & Target Sandbox",
      "zh": "[PRO] 零信任 `src/AgentVault.sol` 限额与白名单沙箱"
    },
    "summary": {
      "hu": "Kódolj éles `AgentVault.sol` szerződést: on-chain napi limit, engedélyezett célcím + 4-bájtos szelektor allowlist, CEI és vészfék!",
      "en": "Build a production `AgentVault.sol`: on-chain daily spending cap, target+selector allowlist, CEI, and guardian pause!",
      "zh": "编写生产级 `AgentVault.sol`：链上日限额、目标合约+4 字节函数选择器白名单、CEI 与紧急暂停！"
    },
    "agenticNote": {
      "hu": "Még ha az AI ágens kulcsa kompromittálódik is, csak jóváhagyott szelektorokat hívhat napi limiten belül — nulla teljes kincstár-vesztés!",
      "en": "Even if the agent key leaks, it can ONLY invoke allowlisted selectors within its daily cap!",
      "zh": "即使智能体密钥泄露，也仅能在日限额内调用白名单选择器，绝不会掏空主金库！"
    },
    "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.28;\ncontract AgentVault {\n    address public immutable OWNER;\n    address public agent;\n    uint256 public dailyCap;\n    uint256 public spentToday;\n    uint64  public windowStart;\n    bool    public paused;\n    mapping(address => mapping(bytes4 => bool)) public allowedCall;\n    error Denied(); error CapExceeded();\n    function execute(address target, uint256 value, bytes calldata data) external returns (bytes memory) {\n        if (paused || msg.sender != agent || data.length < 4) revert Denied();\n        if (!allowedCall[target][bytes4(data[:4])]) revert Denied();\n        if (block.timestamp >= windowStart + 1 days) { windowStart = uint64(block.timestamp); spentToday = 0; }\n        if (spentToday + value > dailyCap) revert CapExceeded();\n        spentToday += value; // Effect BEFORE interaction!\n        (bool ok, bytes memory ret) = target.call{value: value}(data);\n        if (!ok) revert Denied();\n        return ret;\n    }\n}",
    "steps": [
      {
        "line": 13,
        "state": [
          {
            "k": "selector",
            "v": "allowedCall[target][sig]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "4-bájtos szelektor-szintű allowlist: az ágens csak pontosan engedélyezett függvényeket hívhat meg!",
          "en": "4-byte selector allowlist restricts the agent to exact pre-approved functions!",
          "zh": "4 字节选择器白名单将智能体锁定在精确预批准函数上！"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "CEI",
            "v": "spentToday += value BEFORE call"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `spentToday` frissítése a `.call` ELŐTT történik (CEI + napi ablak).",
          "en": "`spentToday` updates BEFORE `.call` (strict CEI + 24h cap).",
          "zh": "在 `.call` 之前先累加 `spentToday`（严格 CEI + 24 小时限额）。"
        }
      },
      {
        "line": 19,
        "state": [
          {
            "k": "vault",
            "v": "Zero-Trust active"
          }
        ],
        "out": [
          "AgentVault: blocked unauthorized transfer() selector; allowed whitelisted update()"
        ],
        "explain": {
          "hu": "Valódi kriptográfiai Zero-Trust homokozó on-chain AI ágensek számára!",
          "en": "True cryptographic Zero-Trust sandbox for autonomous on-chain agents!",
          "zh": "面向自主链上智能体的真正密码学零信任沙箱！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért vizsgálja a `AgentVault.execute` a `bytes4(data[:4])` szelektort a célcím mellett?",
        "en": "Why does `AgentVault.execute` check `bytes4(data[:4])` in addition to `target`?",
        "zh": "为什么 `AgentVault.execute` 除了检查 `target` 还要校验 `bytes4(data[:4])`？"
      },
      "opts": [
        {
          "hu": "Így engedélyezhetsz pl. csak egy biztonságos `updateReading()` függvényt ugyanazon a szerződésen, miközben minden más (pl. `withdrawAll`) tiltott marad",
          "en": "Allows whitelisting a single safe function on `target` while blocking admin or drain functions on the same contract",
          "zh": "可仅放行目标合约上的单个安全函数，同时封锁同一合约上的其他高危函数"
        },
        {
          "hu": "A bájtkód tömörítéséhez",
          "en": "To compress bytecode",
          "zh": "压缩字节码"
        },
        {
          "hu": "Nincs jelentősége",
          "en": "No reason",
          "zh": "无意义"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Célcím + 4-bájtos szelektor + napi ETH limit + vészfék = intézményi szintű ágens-kincstár.",
        "en": "Target + selector + daily cap + pause = institutional-grade agent treasury.",
        "zh": "目标地址 + 选择器 + 日限额 + 暂停开关 = 机构级智能体金库。"
      }
    }
  },
  {
    "id": "ext-formal-halmos",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Formális Verifikáció (`Halmos` & Szimbolikus Végrehajtás)",
      "en": "[PRO] Formal Verification (`Halmos` Symbolic Proofs)",
      "zh": "[PRO] 形式化验证（`Halmos` 符号执行证明）"
    },
    "summary": {
      "hu": "Bizonyítsd be matematikailag AZ ÖSSZES lehetséges `int32` bemenetre (`check_`), hogy az invariáns sosem sérülhet!",
      "en": "Mathematically prove across ALL possible `int32` inputs (`check_`) that your invariant can NEVER be violated!",
      "zh": "用 `check_` 符号执行对全部可能 `int32` 输入数学证明不变量永不被破坏！"
    },
    "agenticNote": {
      "hu": "Míg a fuzzing 1 000 mintát próbál ki, a Halmos SMT-megoldó (Z3) a teljes $2^{32}$ vagy $2^{256}$ bemeneti teret bizonyítja!",
      "en": "While fuzzing samples 1,000 inputs, Halmos SMT solving (Z3) proves the ENTIRE input space mathematically!",
      "zh": "模糊测试抽样 1000 次，而 Halmos 基于 Z3 SMT 求解器对整个输入空间给出数学证明！"
    },
    "code": "// Halmos symbolic test (prefix: check_):\nfunction check_ZeroAlwaysBeatsNegative(int32 neg) public {\n    vm.assume(neg >= -90 && neg < 0);\n    oracle.update(\"hill\", 0, true);\n    oracle.update(\"park\", neg, true);\n    (bool ok, bytes32 id, int32 t) = oracle.warmest();\n    assert(ok && id == \"hill\" && t == 0);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "solver",
            "v": "Z3 SMT symbolic"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `check_` előtagú tesztet a `halmos` szimbolikus bemenettel bizonyítja minden lehetséges értékre.",
          "en": "`halmos` proves `check_` properties symbolically over all inputs.",
          "zh": "`halmos` 对 `check_` 函数做全输入空间符号证明。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "proof",
            "v": "Q.E.D. (0 counterexamples)"
          }
        ],
        "out": [
          "[PASS] check_ZeroAlwaysBeatsNegative(int32) (paths: 2, counterexamples: 0)"
        ],
        "explain": {
          "hu": "0 ellenpélda = matematikai bizonyítás!",
          "en": "Zero counterexamples = full mathematical proof!",
          "zh": "零反例即构成完整数学证明！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miben erősebb a Halmos/Certora formális verifikáció a véletlenszerű fuzzingnál?",
        "en": "How is formal verification (Halmos/Certora) stronger than randomized fuzzing?",
        "zh": "形式化验证（Halmos/Certora）相比随机模糊测试强在哪里？"
      },
      "opts": [
        {
          "hu": "SMT-megoldóval a teljes bemeneti teret bizonyítja, így olyan 1-a-billióhoz szélsőértéket is megtalál, amit a fuzzing elszalaszthat",
          "en": "Uses SMT solvers to prove the entire input space, catching 1-in-a-trillion edge cases fuzzers miss",
          "zh": "借助 SMT 求解器覆盖全输入空间，捕获随机抽样极易漏掉的万亿分之一极端反例"
        },
        {
          "hu": "Nem igényel Solidity kódot",
          "en": "Needs no Solidity",
          "zh": "不需要 Solidity"
        },
        {
          "hu": "Automatikusan deployol",
          "en": "Auto-deploys",
          "zh": "自动部署"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Foundry Unit + Fuzz + Invariant + Halmos a csúcsminőségű DeFi biztosíték.",
        "en": "Unit + Fuzz + Invariant + Halmos delivers top-tier DeFi assurance.",
        "zh": "单测 + 模糊 + 不变量 + Halmos 是顶级 DeFi 合约保障。"
      }
    }
  },
  {
    "id": "ext-erc4337-sessions",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Account Abstraction (ERC-4337) & Ágens Session Kulcsok",
      "en": "[PRO] Account Abstraction (ERC-4337) & Session Keys",
      "zh": "[PRO] 账户抽象（ERC-4337）与智能体 Session Key"
    },
    "summary": {
      "hu": "Adj ideiglenes, idő- és költés-korlátos ERC-4337 Session Key-t az AI ágensnek Paymaster gáz-szponzorálással!",
      "en": "Issue short-lived, capped ERC-4337 Session Keys to AI agents with Paymaster gas sponsorship!",
      "zh": "向 AI 智能体签发限时限额的 ERC-4337 Session Key，并搭配 Paymaster 代付 Gas！"
    },
    "agenticNote": {
      "hu": "Az ágens 24 órás lejáratú, 1 kattintással visszavonható session kulccsal működik — a felhasználó főkulcsa sosem kerül online!",
      "en": "Agents run on 24h revocable session keys while the user's root passkey stays offline!",
      "zh": "智能体使用 24 小时可随时吊销的会话密钥，用户根密钥永不触网！"
    },
    "code": "struct SessionKey {\n    address signer;\n    uint48  validUntil;\n    uint128 maxSpendWei;\n    bytes4  allowedSelector;\n}\n// Smart Account validateUserOp checks signature + validUntil + selector!",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "expiry",
            "v": "uint48 validUntil"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `validUntil` automatikusan érvényteleníti a session kulcsot lejárat után még visszavonás nélkül is!",
          "en": "`validUntil` expires the session key automatically even if nobody revokes it!",
          "zh": "`validUntil` 到期后自动失效，无需手动撤销！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "AA",
            "v": "ERC-4337 validateUserOp"
          }
        ],
        "out": [
          "ERC-4337 SessionKey validated (expires in 24h, gas sponsored by Paymaster)"
        ],
        "explain": {
          "hu": "Zökkenőmentes, gáz-mentes és szigorúan korlátozott Web3 ágens-élmény.",
          "en": "Delivers gasless, tightly scoped autonomous Web3 agent UX.",
          "zh": "打造免 Gas、强受限的下一代自主 Web3 智能体体验。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az ERC-4337 Session Key legnagyobb előnye AI ágensek számára?",
        "en": "What is the biggest advantage of ERC-4337 Session Keys for AI agents?",
        "zh": "ERC-4337 Session Key 对 AI 智能体的最大优势是什么？"
      },
      "opts": [
        {
          "hu": "Időben lejáró, célcímre/szelektorra és összegre korlátozott kulcs, amely nem veszélyezteti a felhasználó főtárcáját",
          "en": "Time-expiring, selector- and spend-scoped key that never exposes the user's root wallet",
          "zh": "限时、限函数选择器且限额的临时密钥，绝不暴露用户主钱包根权限"
        },
        {
          "hu": "Korlátlan jogosultság örökre",
          "en": "Unlimited access forever",
          "zh": "永久无限权限"
        },
        {
          "hu": "Kikapcsolja a blokkláncot",
          "en": "Disables the chain",
          "zh": "关闭区块链"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Session Keys + Paymasters a modern Web3 AI alkalmazások kulcs-architektúrája.",
        "en": "Session Keys plus Paymasters power modern autonomous Web3 apps.",
        "zh": "Session Key 搭配 Paymaster 是现代自主 Web3 应用的核心架构。"
      }
    }
  },
  {
    "id": "ext-capstone-auditor",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm Smart Contract Biztonsági Auditor",
      "en": "[PRO] Capstone: Autonomous Smart Contract Security Auditor",
      "zh": "[PRO] 综合毕业实战：自主智能合约安全审计智能体"
    },
    "summary": {
      "hu": "Fűzd össze egyetlen autonóm auditor kapuba a `forge build --sizes`, `forge test -vvv`, 1000-es fuzzing, invariánsok, `slither` és `AgentVault` ellenőrzést!",
      "en": "Combine `forge build --sizes`, `forge test -vvv`, fuzzing, invariants, `slither`, and `AgentVault` checks into one autonomous auditor!",
      "zh": "整合 `forge build --sizes`、`forge test -vvv`、模糊测试、不变量、`slither` 与 `AgentVault` 检查为一体！"
    },
    "agenticNote": {
      "hu": "Egyetlen sorban igazolja a bájtkód-méretet, a `0°C` vs `isOnline=false` orákulumot, a CEI-t és a Zero-Trust költési plafont.",
      "en": "Verifies bytecode size, `0°C` vs `isOnline=false` oracle logic, CEI reentrancy safety, and Zero-Trust vault caps in one run.",
      "zh": "一站式校验合约体积、`0°C` 对比 `isOnline=false`、CEI 重入防线与零信任金库上限。"
    },
    "code": "// Autonomous Web3 Security Audit Gate:\n// 1. forge build --sizes                 (EIP-170 < 24KB)\n// 2. forge test -vvv --fuzz-runs 1000    (WeatherOracle + AgentVault + CEI)\n// 3. slither . --fail-high               (0 High / 0 Reentrancy / 0 tx.origin)\n// Verdict: {\"compile\":true,\"fuzz\":true,\"invariants\":true,\"slither_clean\":true}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "gate1",
            "v": "compile + <24KB"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Solc 0.8.28 fordítás és EIP-170 méret-ellenőrzés.",
          "en": "Solc 0.8.28 compilation and EIP-170 size check.",
          "zh": "Solc 0.8.28 编译与 EIP-170 字节码体积校验。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "gate2",
            "v": "unit + fuzz + invariant"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Teljes Foundry teszt- és fuzz-mátrix `WeatherOracle.sol` és `AgentVault.sol` szerződéseken.",
          "en": "Full Foundry unit, fuzz, and invariant matrix on `WeatherOracle.sol` & `AgentVault.sol`.",
          "zh": "在 `WeatherOracle.sol` 与 `AgentVault.sol` 上跑通单测、模糊与不变量矩阵。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "verdict",
            "v": "ALL GREEN"
          }
        ],
        "out": [
          "{\"compile\":true,\"fuzz\":true,\"invariants\":true,\"slither_clean\":true}"
        ],
        "explain": {
          "hu": "Gépileg ellenőrizhető biztonsági ítélet minden főhálózati telepítés előtt!",
          "en": "Machine-verifiable security sign-off before any mainnet deployment!",
          "zh": "主网部署前签发机器可验证的安全审计回执！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező a Foundry tesztek ÉS a Slither ÉS a formális/invariáns ellenőrzés együttes futtatása főhálózati deploy előtt?",
        "en": "Why combine Foundry tests, fuzzing/invariants, and Slither before any mainnet deployment?",
        "zh": "为什么主网部署前必须同时运行 Foundry 测试、模糊/不变量与 Slither？"
      },
      "opts": [
        {
          "hu": "Mert a láncra tett kód visszafordíthatatlanul kezelhet valós értéket, és a rétegzett ellenőrzés többféle hiba-osztályt fog meg",
          "en": "Because deployed bytecode manages real irreversible value, and layered tools catch orthogonal vulnerability classes",
          "zh": "链上代码不可逆且掌管真实资产，多层工具互补捕获不同类型的漏洞"
        },
        {
          "hu": "Csak hosszabb CI logért",
          "en": "Just for longer CI logs",
          "zh": "只为拉长日志"
        },
        {
          "hu": "Mert a Solidity nem ellenőrzi a szintaxist",
          "en": "Solidity doesn't check syntax",
          "zh": "Solidity 不查语法"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A mélységi verifikáció a professzionális Web3 mérnökség védjegye.",
        "en": "Defense-in-depth verification is the hallmark of professional Web3 engineering.",
        "zh": "纵深验证是专业 Web3 安全工程的核心标志。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
