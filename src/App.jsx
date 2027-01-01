import SpendingTransferPanel from './SpendingTransferPanel.jsx';
import {
  createSpendingClient
} from './spending-client.mjs';
import {
  validateSpendingStatus,
  spendingStatusLabel
} from './spending-status.mjs';

import RoyalRanking from './RoyalRanking.jsx';
import jewelNameArt from "./sakura-jewel/name.png";
import {
 preloadMarket as mktPreloadMarket
} from './mkt-market-preload.mjs';
import {
 warmStaticMarket
} from './mkt-static-market.mjs';
import {
 useEffect as useMktMarketEffect
} from 'react';
import "./sakura-v3/shoes-v20.css";
import myShoesBanner from "./myshoes-v219-banner.png";
import myShoesForge from "./myshoes-v219-forge.png";
import SakuraGauge from './SakuraGauge.jsx';
import { ownedDisplayArt } from './sakura-v3/owned-display-art.mjs';
import {useTestShoeDesigns,TestShoeDesignPanel} from './TestShoeDesign.jsx';
// Display only: use the existing authoritative player stats.
function RoyalHomeMeter({kind,label,value,max,active=false,multiplier}){
 const valid=Number.isFinite(value)&&Number.isFinite(max)&&max>0;
 const percent=valid?Math.min(100,Math.max(0,value/max*100)):0;
 const caption=kind==='energy'?(valid?value.toFixed(2)+' / '+max.toFixed(2):'—'):active&&Number.isFinite(multiplier)?'×'+multiplier.toFixed(2):valid?Math.round(percent)+'%':'—';
 return <div className={'royal-home-meter royal-home-meter-'+kind+(active?' mkt-fever-glow':'')} aria-label={label+' '+caption}><span className="sr-only">{label}</span><strong>{caption}</strong><div className="royal-meter-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={valid?percent:undefined}><i style={{width:percent+'%'}}/></div></div>;
}
import './sakura-v3/live.css';
import './sakura-v3/royal-2027-stage1.css';
import MintLayoutPreview from './MintLayoutPreview.jsx';
const sakuraStart = `${import.meta.env.BASE_URL}mkt-sakura-2027/home-start-button.png`;
import sakuraMission from './sakura-v3/mission.webp';
import { exhibitionIds } from './mkt-rotation.mjs';
import { approvedShoeImage, rotationBucket, uniqueExhibitionIds } from './mkt-approved-shoes.mjs';
import { shoeSvg as mktShoeArt } from './mkt-sneaker-art.mjs';
import ApprovedMarket from "./ApprovedMarket.jsx";
import MktShoeStudio from "./MktShoeStudio.jsx";
import {useContext as usePremiumContext} from 'react';
import {PremiumGachaConnection} from './premium-gacha-connection.js';
import ShoeEquipment from "./ShoeEquipment.jsx";
import ExplorationEquipmentPanel from "./ExplorationEquipmentPanel.jsx";
import ShoeGrowth from './ShoeGrowth.jsx';
import { smoothDisplaySpeed } from './game-speed-smoothing.js';
import WalkingScreen, { unlockWalkSound, WalkResult } from './WalkingScreen.jsx';
import { createPortal as createWalkPortal } from 'react-dom';
import { syncWalkPosition } from './game-walk-sync.js';
import NetworkNotice from './NetworkNotice.jsx';
import {
  toggleWalkPause,
  resolveRecoveryPause,
  getDisplayPaused
} from './game-walk-pause.js';
import { resolveConfirmedMeters } from './game-confirmed-distance.js';
import {
  saveWalkCheckpoint,
  readWalkCheckpoint,
  clearWalkCheckpoint,
  restoreWalkCheckpoint,
  restoredWalkSummary
} from './game-walk-checkpoint.js';
import {
  recoverWalk,
  isRetryableWalkError
} from './game-walk-recovery.js';
import { startServerWalk, sendServerWalkSample, finishServerWalk, repairServerShoe } from './game-walk-api.js';
import { connectGame } from './game-connect.js';
import { readGameSession, saveGameSession, forgetGameSession } from './game-session-cache.js';
import { signGameMessage } from './game-wallet.js';
import { gameApi } from './game-api.js';
import { usePlayerProfile, PlayerProfileEditor, validAvatar } from './PlayerProfile.jsx';
import {ComputeBudgetProgram as MktAppComputeBudget} from '@solana/web3.js';
import { Buffer } from 'buffer';
import { Connection, PublicKey, SystemProgram, Transaction, TransactionInstruction, ComputeBudgetProgram } from '@solana/web3.js';
import { getAssociatedTokenAddressSync, createAssociatedTokenAccountIdempotentInstruction, createTransferCheckedInstruction, getMint, getAccount, NATIVE_MINT, TOKEN_PROGRAM_ID, createInitializeAccountInstruction, createCloseAccountInstruction } from '@solana/spl-token';
import { getWallets } from '@wallet-standard/app';
import bs58 from 'bs58';
import nacl from 'tweetnacl';
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Home, Footprints, Store, Trophy, Wallet, Bell, Settings, User, Gift, ClipboardCheck,
  ShieldCheck, AlertTriangle, Lock, Sparkles, Compass, Navigation,
  Zap, Award, ArrowUpRight, ArrowDownLeft, RefreshCw, CreditCard,
  CheckCircle2, XCircle, ChevronRight, ChevronLeft, Search, Filter,
  Sliders, Layers, Crown, Gem, Flame, Info, ExternalLink, Globe,
  Play, Pause, Square, Radio, Cpu, Database, Server, KeyRound,
  Heart, Star, Eye, HelpCircle, Terminal, Activity, Clock
} from 'lucide-react';

if (!globalThis.Buffer) globalThis.Buffer = Buffer;

/**
 * ============================================================================
 * MKT WORLD – MOVE TO EARN (SOLANA WEB3 M2E COMMERCIAL ARCHITECTURE)
 * ============================================================================
 * Strict Zero-Fake Policy:
 * - No mock wallet balances, no fake initial NFTs, no demo bypasses.
 * - Real Solana provider & Wallet Standard detection + cryptographic signing.
 * - Real Solana JSON-RPC balance & USDC SPL token inquiry (Devnet / Mainnet).
 * - Deterministic 100,000 Procedural SVG Sneaker Engine (Zero-duplication).
 * - Real navigator.geolocation.watchPosition with Haversine & speed validation.
 */

// ----------------------------------------------------------------------------
// 1. MULTI-LANGUAGE I18N DICTIONARY (JA / EN / KO / ZH)
// ----------------------------------------------------------------------------
const TRANSLATIONS = {
  ja: {
    subtitle: 'MOVE TO EARN',
    navHome: 'ホーム',
    navSneakers: 'シューズ',
    navMarket: 'マーケット',
    navRanking: 'ランキング',
    navWallet: 'ウォレット',
    buyPrompt: 'マーケットでシューズを購入してください',
    buyPromptSub: 'NFTシューズの所有権がブロックチェーン上で確認されるまで、報酬付きGPS歩行は開始できません。',
    goToMarket: 'マーケットプレイスへ移動',
    startWalk: 'START',
    noSneakerLocked: 'シューズ未装備のため開始不可',
    connectWallet: 'Solanaウォレット接続',
    onboardingTitle: 'MKT WORLD オンボーディング',
    stepAccount: '1. アカウント登録',
    stepTerms: '2. 利用規約・リスク開示への同意',
    stepWallet: '3. MetaMask (Solana) / Wallet Standard 接続',
    stepSign: '4. ウォレット所有確認（端末内）',
    stepMarket: '5. マーケットでNFTシューズ購入',
    energy: 'エナジー',
    todayMkw: '本日の獲得MKW',
    distance: '本日の歩行距離',
    exp: '獲得経験値',
    calories: '消費カロリー推定',
    dailyCap: '日次報酬上限',
    streak: '連続プレイ日数',
    dailyMission: 'デイリーミッション',
    spending: 'Spending',
    vault: 'Vault',
    unissued: '未発行 (SPL Mint待機中)',
    feeBreakdown: '手数料内訳 (スマートコントラクト自動分配)',
    sellerShare: '出品者受取 (94%)',
    platformFee: '運営手数料 (2%)',
    creatorFee: 'クリエイター還元 (4%)',
    catalogExplorer: '100,000種 デザインカタログ検証',
    adminSpec: '運営管理・システムアーキテクチャ仕様',
  },
  en: {
    subtitle: 'MOVE TO EARN',
    navHome: 'Home',
    navSneakers: 'Sneakers',
    navMarket: 'Market',
    navRanking: 'Ranking',
    navWallet: 'Wallet',
    buyPrompt: 'Please purchase a sneaker in the Marketplace',
    buyPromptSub: 'Reward-enabled GPS walking is locked until on-chain NFT sneaker ownership is verified.',
    goToMarket: 'Go to Marketplace',
    startWalk: 'START',
    noSneakerLocked: 'Locked: No Sneaker Equipped',
    connectWallet: 'Connect Solana Wallet',
    onboardingTitle: 'MKT WORLD Onboarding',
    stepAccount: '1. Account Creation',
    stepTerms: '2. Terms & Risk Disclosure Agreement',
    stepWallet: '3. MetaMask (Solana) / Wallet Standard Connect',
    stepSign: '4. Cryptographic Signature Verification',
    stepMarket: '5. Purchase NFT Sneaker on Marketplace',
    energy: 'Energy',
    todayMkw: "Today's MKW",
    distance: 'Distance Today',
    exp: 'EXP Earned',
    calories: 'Est. Calories',
    dailyCap: 'Daily Reward Cap',
    streak: 'Active Streak',
    dailyMission: 'Daily Missions',
    spending: 'Spending',
    vault: 'Vault',
    unissued: 'Unissued (Awaiting SPL Mint)',
    feeBreakdown: 'Smart Contract Fee Split',
    sellerShare: 'Seller Receives (94%)',
    platformFee: 'Platform Fee (2%)',
    creatorFee: 'Creator Royalty (4%)',
    catalogExplorer: '100,000 Design Catalog Inspector',
    adminSpec: 'Admin Governance & System Architecture',
  },
  ko: {
    subtitle: 'MOVE TO EARN',
    navHome: '홈',
    navSneakers: '슈즈',
    navMarket: '마켓',
    navRanking: '랭킹',
    navWallet: '지갑',
    buyPrompt: '마켓에서 슈즈를 구매해 주세요',
    buyPromptSub: '블록체인에서 NFT 슈즈 소유권이 확인되기 전까지 보상형 GPS 걷기를 시작할 수 없습니다.',
    goToMarket: '마켓플레이스로 이동',
    startWalk: 'START',
    noSneakerLocked: '슈즈 미장착으로 시작 불가',
    connectWallet: 'Solana 지갑 연결',
    onboardingTitle: 'MKT WORLD 온보딩',
    stepAccount: '1. 계정 생성',
    stepTerms: '2. 이용약관 및 위험 고지 동의',
    stepWallet: '3. MetaMask (Solana) / Wallet Standard 연결',
    stepSign: '4. 지갑 서명 본인 인증',
    stepMarket: '5. 마켓에서 NFT 슈즈 구매',
    energy: '에너지',
    todayMkw: '오늘 획득 MKW',
    distance: '오늘 이동 거리',
    exp: '획득 경험치',
    calories: '소모 칼로리 추정',
    dailyCap: '일일 보상 한도',
    streak: '연속 플레이 일수',
    dailyMission: '일일 미션',
    spending: 'Spending',
    vault: 'Vault',
    unissued: '미발행 (SPL Mint 대기)',
    feeBreakdown: '스마트 컨트랙트 수수료 배분',
    sellerShare: '판매자 수령 (94%)',
    platformFee: '운영 수수료 (2%)',
    creatorFee: '크리에이터 로열티 (4%)',
    catalogExplorer: '100,000종 디자인 카탈로그 검증',
    adminSpec: '운영 관리 및 시스템 아키텍처',
  },
  zh: {
    subtitle: 'MOVE TO EARN',
    navHome: '首页',
    navSneakers: '跑鞋',
    navMarket: '市场',
    navRanking: '排行',
    navWallet: '钱包',
    buyPrompt: '请在市场购买跑鞋',
    buyPromptSub: '在链上验证NFT跑鞋所有权之前，无法开启带奖励的GPS步行。',
    goToMarket: '前往交易市场',
    startWalk: 'START',
    noSneakerLocked: '未装备跑鞋无法开始',
    connectWallet: '连接 Solana 钱包',
    onboardingTitle: 'MKT WORLD 新手引导',
    stepAccount: '1. 创建账户',
    stepTerms: '2. 同意服务条款与风险披露',
    stepWallet: '3. MetaMask (Solana) / Wallet Standard 连接',
    stepSign: '4. 钱包签名身份验证',
    stepMarket: '5. 在市场购买NFT跑鞋',
    energy: '能量',
    todayMkw: '今日获得 MKW',
    distance: '今日步行距离',
    exp: '获得经验值',
    calories: '预估消耗卡路里',
    dailyCap: '每日奖励上限',
    streak: '连续活跃天数',
    dailyMission: '每日任务',
    spending: 'Spending',
    vault: 'Vault',
    unissued: '未发行 (等待SPL铸造)',
    feeBreakdown: '智能合约手续费分配',
    sellerShare: '卖家实收 (94%)',
    platformFee: '平台手续费 (2%)',
    creatorFee: '创作者版税 (4%)',
    catalogExplorer: '100,000款设计目录浏览器',
    adminSpec: '运营管理与系统架构规范',
  }
};

// ----------------------------------------------------------------------------
// 2. SOLANA CONSTANTS & TOKEN METADATA (STRICT REAL ADDRESSES)
// ----------------------------------------------------------------------------
const SOLANA_NETWORKS = {
  'mainnet-beta': {
    label: 'Solana Mainnet-Beta',
    rpc: 'https://api.mainnet-beta.solana.com',
    explorer: 'https://explorer.solana.com',
    usdcMint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', // Official Circle Mainnet USDC
  },
  devnet: {
    label: 'Solana Devnet',
    rpc: 'https://api.devnet.solana.com',
    explorer: 'https://explorer.solana.com/?cluster=devnet',
    usdcMint: '4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU', // Official Circle Devnet USDC
  }
};

// Governance & Utility Token Registry (Explicitly marked unissued until deployed on-chain)
const MKT_TOKEN_META = {
  symbol: 'MKT',
  name: 'MKT Governance Token',
  maxSupply: '1,000,000,000',
  decimals: 9,
  mintAddress: null, // Mainnet is not deployed
  devnetMintAddress: 'F4qceFQBQ3Xhsq8LD3JvqYpbtTfSwR45UL4Ui6NF4gQm',
  status: 'DEVNET_TEST_ONLY'
};

const MKW_TOKEN_META = {
  symbol: 'MKW',
  name: 'MKT World Utility Token',
  decimals: 6,
  mintAddress: null, // Mainnet is not deployed
  devnetMintAddress: 'DDaimKPUikwktwb3sUFrKJFgw9aQ9rNwzqcjB9UAstyL',
  status: 'DEVNET_TEST_ONLY'
};

// ----------------------------------------------------------------------------
// 3. 100,000 PROCEDURAL SVG SNEAKER DESIGN ENGINE (ZERO-DUPLICATION)
// ----------------------------------------------------------------------------
/**
 * Deterministic 32-bit FNV-1a + Mulberry32 PRNG + Mixed-Radix Combinatorial Mapping.
 * Guarantees 100,000 mathematically unique designs (ID 1 to 100,000) without
 * loading 100k objects into memory.
 * Rarity Distribution:
 *   1      .. 40,000  => COMMON (40,000)
 *   40,001 .. 70,000  => UNCOMMON (30,000)
 *   70,001 .. 90,000  => RARE (20,000)
 *   90,001 .. 99,000  => SUPER RARE (9,000)
 *   99,001 .. 100,000 => LEGENDARY (1,000)
 */
const RARITY_CONFIG = {
  COMMON: {
    label: 'COMMON',
    jp: 'コモン',
    badgeBg: 'bg-[#FFF5F8] text-[#49333F] border-[#F5B8D0]',
    cardGlow: 'shadow-[0_10px_30px_rgba(245,184,208,0.35)] border-[#F5B8D0]',
    auraGradient: 'from-[#FFFFFF] via-[#FFF5F8] to-[#F9D5E5]',
    statRange: [1, 10],
    multiplier: '1.0x',
  },
  UNCOMMON: {
    label: 'UNCOMMON',
    jp: 'アンコモン',
    badgeBg: 'bg-[#D5F5E3] text-[#23533A] border-[#88D8B0]',
    cardGlow: 'shadow-[0_12px_34px_rgba(136,216,176,0.35)] border-[#9EE6C0]',
    auraGradient: 'from-[#FFFFFF] via-[#F2FBF6] to-[#D5F5E3]',
    statRange: [8, 18],
    multiplier: '1.35x',
  },
  RARE: {
    label: 'RARE',
    jp: 'レア',
    badgeBg: 'bg-[#E6D9FF] text-[#3B2667] border-[#C5B0FF]',
    cardGlow: 'shadow-[0_14px_38px_rgba(197,176,255,0.45)] border-[#C5B0FF]',
    auraGradient: 'from-[#FFFFFF] via-[#F6F0FF] to-[#E6D9FF]',
    statRange: [15, 32],
    multiplier: '1.8x',
  },
  'SUPER RARE': {
    label: 'SUPER RARE',
    jp: 'スーパーレア',
    badgeBg: 'bg-gradient-to-r from-[#F9D5E5] via-[#E6D9FF] to-[#F5B8D0] text-[#49333F] border-[#EC78A7]',
    cardGlow: 'shadow-[0_16px_44px_rgba(236,120,167,0.5)] border-[#EC78A7]',
    auraGradient: 'from-[#FFF5F8] via-[#F9D5E5] to-[#E6D9FF]',
    statRange: [28, 55],
    multiplier: '2.5x',
  },
  LEGENDARY: {
    label: 'LEGENDARY',
    jp: 'レジェンダリー',
    badgeBg: 'bg-gradient-to-r from-[#FFF8E7] via-[#F9D5E5] to-[#F3E5AB] text-[#5C4018] border-[#D4AF37]',
    cardGlow: 'shadow-[0_20px_50px_rgba(212,175,55,0.55)] border-[#D4AF37]',
    auraGradient: 'from-[#FFFDF7] via-[#FFF5F8] to-[#F9E8B2]',
    statRange: [50, 95],
    multiplier: '3.6x',
  }
};

const SNEAKER_TYPES = [
  { id: 'WALKER', label: 'WALKER', speed: '1.0 - 6.0 km/h', desc: '安定歩行・バランス型', baseRate: 4.0 },
  { id: 'JOGGER', label: 'JOGGER', speed: '4.0 - 10.0 km/h', desc: '早歩き〜ジョギング・高効率型', baseRate: 5.0 },
  { id: 'RUNNER', label: 'RUNNER', speed: '8.0 - 20.0 km/h', desc: 'ランニング専用・最高報酬率', baseRate: 6.0 },
  { id: 'TRAINER', label: 'TRAINER', speed: '1.0 - 20.0 km/h', desc: '全速度対応・柔軟モデル', baseRate: 5.2 },
];

// Deterministic integer hash for design verification ID
function computeDesignHash(designId, traitsTuple) {
  let h1 = 0xdeadbeef ^ designId;
  let h2 = 0x41c6ce57 ^ designId;
  const str = `${designId}:${traitsTuple.join('-')}`;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).toUpperCase().padStart(12, '0');
}

/**
 * Generates a unique, non-colliding sneaker specification for any designId in [1..100000].
 * Uses bijective permutation (affine modular mapping mod 100000 with coprime multiplier)
 * decomposed into mixed-radix trait axes so NO two IDs ever produce the same combination.
 */
function generateSneakerSpec(rawDesignId) {
  const id = Math.max(1, Math.min(100000, Math.floor(rawDesignId)));
  let rarity = 'COMMON';
  let localOffset = id - 1;
  let bucketSize = 40000;

  if (id > 99000) {
    rarity = 'LEGENDARY';
    localOffset = id - 99001;
    bucketSize = 1000;
  } else if (id > 90000) {
    rarity = 'SUPER RARE';
    localOffset = id - 90001;
    bucketSize = 9000;
  } else if (id > 70000) {
    rarity = 'RARE';
    localOffset = id - 70001;
    bucketSize = 20000;
  } else if (id > 40000) {
    rarity = 'UNCOMMON';
    localOffset = id - 40001;
    bucketSize = 30000;
  }

  // Bijective permutation inside the rarity bucket using a coprime stride
  // Guarantees 1-to-1 uniqueness across all 100,000 IDs
  const coprimeStride = 7919; // Prime coprime to 40000, 30000, 20000, 9000, 1000
  const perm = (localOffset * coprimeStride + 137) % bucketSize;

  // Mixed-radix decomposition (4 * 4 * 5 * 5 * 4 * 5 * 5 * 2 = 80,000 unique trait vectors per rarity!)
  let rem = perm;
  const silhouetteIdx = rem % 4; rem = Math.floor(rem / 4); // Low, Mid-Ribbon, High-Couture, Aero-Runner
  const toeIdx = rem % 4; rem = Math.floor(rem / 4);        // Round-Pearl, Sculpted, Wingtip, Crystal-Cap
  const soleIdx = rem % 5; rem = Math.floor(rem / 5);       // Cloud-Wave, Platform-Luxe, Air-Crystal, Gold-Trim, Sculpt-Flow
  const paletteIdx = rem % 5; rem = Math.floor(rem / 5);    // Rarity-curated luxury palettes
  const laceIdx = rem % 4; rem = Math.floor(rem / 4);       // Satin-Bow, Cross-Pearl, Tiara-Strap, Double-Silk
  const patternIdx = rem % 5; rem = Math.floor(rem / 5);    // Plain-Pearl, Quilted-Diamond, Floral-Filigree, Star-Dust, Aurora-Wave
  const charmIdx = rem % 5; rem = Math.floor(rem / 5);      // Heart-Pendant, Pearl-Drop, Angel-Wing, Royal-Crown, Star-Crystal
  const finishIdx = rem % 2;                                // Satin-Pearl vs Iridescent-Luster

  const palettesByRarity = {
    COMMON: [
      { name: 'Blossom Cream', main: '#FFF5F8', sub: '#F9D5E5', accent: '#EC78A7', sole: '#FFFFFF', metal: '#E8C5D4', gem: '#F5B8D0' },
      { name: 'Pure Milk Pink', main: '#FFFFFF', sub: '#FADCE9', accent: '#E582AB', sole: '#FFF9FB', metal: '#D8B4C4', gem: '#F9D5E5' },
      { name: 'Rose Powder', main: '#FDECF2', sub: '#F5B8D0', accent: '#D96B98', sole: '#FFFFFF', metal: '#DFC1CE', gem: '#EC78A7' },
      { name: 'Chiffon Ivory', main: '#FFFDF9', sub: '#F9D5E5', accent: '#F08AB4', sole: '#F8EEF2', metal: '#D6B8C5', gem: '#F5B8D0' },
      { name: 'Sakura Mist', main: '#FCEEF4', sub: '#F7C6DB', accent: '#E272A0', sole: '#FFFFFF', metal: '#DEC0CE', gem: '#F9D5E5' },
    ],
    UNCOMMON: [
      { name: 'Mint Pastel Rose', main: '#FFF5F8', sub: '#D5F5E3', accent: '#EC78A7', sole: '#FFFFFF', metal: '#C0C0C0', gem: '#88D8B0' },
      { name: 'Pistachio Pearl', main: '#F2FBF6', sub: '#F9D5E5', accent: '#68B994', sole: '#FFF8FB', metal: '#C8D6CF', gem: '#EC78A7' },
      { name: 'Dewdrop Pink', main: '#FFFFFF', sub: '#D5F5E3', accent: '#E574A2', sole: '#F4FCF8', metal: '#C0C0C0', gem: '#A3E4C1' },
      { name: 'Matcha Cream', main: '#F7FDF9', sub: '#F5B8D0', accent: '#5DAE8B', sole: '#FFFFFF', metal: '#BFC9C4', gem: '#F5B8D0' },
      { name: 'Spring Sorbet', main: '#FFF7FA', sub: '#CFF2E0', accent: '#EC78A7', sole: '#FFFFFF', metal: '#C5D0CB', gem: '#7CD1A7' },
    ],
    RARE: [
      { name: 'Lavender Twilight', main: '#F7F2FF', sub: '#E6D9FF', accent: '#EC78A7', sole: '#FFFFFF', metal: '#C0C0C0', gem: '#B399FF' },
      { name: 'Celestial Rose', main: '#FFF5F8', sub: '#DCE8FF', accent: '#9B7EDE', sole: '#F8F6FF', metal: '#C8D0E0', gem: '#89B4FA' },
      { name: 'Aurora Lilac', main: '#FFFFFF', sub: '#E6D9FF', accent: '#D86FA0', sole: '#F5F0FF', metal: '#C0C0C0', gem: '#C5B0FF' },
      { name: 'Amethyst Silk', main: '#F9F4FF', sub: '#F9D5E5', accent: '#8A6FDF', sole: '#FFFFFF', metal: '#B8C0D0', gem: '#EC78A7' },
      { name: 'Starlight Blue', main: '#F4F8FF', sub: '#E6D9FF', accent: '#EC78A7', sole: '#FFFFFF', metal: '#C0C0C0', gem: '#9CC2FF' },
    ],
    'SUPER RARE': [
      { name: 'Rose Gold Couture', main: '#FFF5F8', sub: '#F5B8D0', accent: '#B76E79', sole: '#FFF9FB', metal: '#E0A99A', gem: '#B388EB' },
      { name: 'Hologram Seraph', main: '#FDF7FF', sub: '#E6D9FF', accent: '#EC78A7', sole: '#FFFFFF', metal: '#D4A5A5', gem: '#9D65C9' },
      { name: 'Pink Quartz Prism', main: '#FFF2F7', sub: '#F9D5E5', accent: '#C86D88', sole: '#FAF4FF', metal: '#C0C0C0', gem: '#D980FA' },
      { name: 'Velvet Orchid', main: '#F9F0FF', sub: '#F5B8D0', accent: '#9C4DCC', sole: '#FFFFFF', metal: '#DDA098', gem: '#EC78A7' },
      { name: 'Imperial Blush', main: '#FFFFFF', sub: '#F7C1D9', accent: '#A64D79', sole: '#FFF5F8', metal: '#E5B0A4', gem: '#A569BD' },
    ],
    LEGENDARY: [
      { name: '24K Sakura Empress', main: '#FFF8FA', sub: '#F9D5E5', accent: '#D4AF37', sole: '#FFFFFF', metal: '#D4AF37', gem: '#E8F4F8' },
      { name: 'Celestial Gold Swan', main: '#FFFFFF', sub: '#FCE4EC', accent: '#C59B27', sole: '#FFFDF7', metal: '#D4AF37', gem: '#F8BBD0' },
      { name: 'Royal Rose Tiara', main: '#FFF5F8', sub: '#F5B8D0', accent: '#D4AF37', sole: '#FFFDF5', metal: '#E2B857', gem: '#FFFFFF' },
      { name: 'Aurelia Diamond', main: '#FFFDF9', sub: '#F9D5E5', accent: '#B8860B', sole: '#FFFFFF', metal: '#D4AF37', gem: '#E0F7FA' },
      { name: 'Sovereign Pearl Gold', main: '#FFF6F9', sub: '#FAD2E1', accent: '#D4AF37', sole: '#FFFDF8', metal: '#CFA332', gem: '#F3E5F5' },
    ]
  };

  const palette = palettesByRarity[rarity][paletteIdx];
  const traitsTuple = [silhouetteIdx, toeIdx, soleIdx, paletteIdx, laceIdx, patternIdx, charmIdx, finishIdx];
  const designHash = computeDesignHash(id, traitsTuple);
  const typeObj = SNEAKER_TYPES[id % 4];

  const silhouetteNames = ['Low-Pearl', 'Ribbon-Mid', 'Haute-High', 'Aero-Sculpt'];
  const charmNames = ['Heart', 'Pearl', 'Angel Wing', 'Royal Crown', 'Star Gem'];

  // Deterministic base attributes scaled by rarity
  const [minStat, maxStat] = RARITY_CONFIG[rarity].statRange;
  const span = maxStat - minStat + 1;
  const baseStats = {
    efficiency: minStat + ((id * 17 + silhouetteIdx * 3) % span),
    luck: minStat + ((id * 23 + charmIdx * 5) % span),
    comfort: minStat + ((id * 31 + soleIdx * 7) % span),
    resilience: minStat + ((id * 37 + toeIdx * 11) % span),
    agility: minStat + ((id * 41 + laceIdx * 13) % span),
    charm: minStat + ((id * 47 + patternIdx * 17) % span),
  };

  return {
    designId: id,
    formattedId: `#${String(id).padStart(6, '0')}`,
    designHash,
    rarity,
    type: typeObj.id,
    name: `${palette.name} ${silhouetteNames[silhouetteIdx]}`,
    palette,
    traits: {
      silhouetteIdx,
      toeIdx,
      soleIdx,
      laceIdx,
      patternIdx,
      charmIdx,
      finishIdx,
      silhouetteLabel: silhouetteNames[silhouetteIdx],
      charmLabel: charmNames[charmIdx],
    },
    baseStats,
  };
}

/**
 * High-Precision Procedural SVG Sneaker Renderer
 * Renders multi-layered vector geometry with pearl luster, metallic gold/silver gradients,
 * crystal gemstones, satin ribbons, angel wings, and crown embellishments.
 */
function ApprovedExhibitionImage({spec,size}) {
  const src = approvedShoeImage(spec);
  if (!src) return <SneakerSVG spec={spec} size={size} />;
  return <img src={src} alt={spec.name} width={size} decoding="async" loading="lazy" style={{width:'100%',maxWidth:size*1.35,aspectRatio:'1 / 1',objectFit:'contain',display:'block'}} />;
}
const MktOriginalSneakerSVG = React.memo(({ spec, size = 220, className = '' }) => {
  const { designId, rarity, palette, traits } = spec;
  const uid = `snk-${designId}-${Math.round(size)}`;
  const isLegendary = rarity === 'LEGENDARY';
  const isSuperRare = rarity === 'SUPER RARE';
  const isRare = rarity === 'RARE';

  // Upper collar height variation
  const collarTopY = traits.silhouetteIdx === 2 ? 42 : traits.silhouetteIdx === 1 ? 56 : 68;
  const heelTopY = traits.silhouetteIdx === 2 ? 46 : traits.silhouetteIdx === 1 ? 60 : 72;

  // Sole thickness variation
  const soleBottomY = traits.soleIdx === 1 ? 168 : 160;

  return (
    <svg
      width={size}
      height={size * 0.78}
      viewBox="0 0 280 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none overflow-visible ${className}`}
      role="img"
      aria-label={`${spec.name} (${spec.formattedId})`}
    >
      <defs>
        {/* Pearl / Silk Main Body Gradient */}
        <linearGradient id={`${uid}-body`} x1="30" y1="40" x2="240" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor={palette.main} />
          <stop offset="100%" stopColor={palette.sub} />
        </linearGradient>

        {/* Metallic / 24K Gold / Rose Gold / Silver Gradient */}
        <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="280" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isLegendary ? '#FFF3B0' : '#FFFFFF'} />
          <stop offset="35%" stopColor={palette.metal} />
          <stop offset="70%" stopColor={isLegendary ? '#AA771C' : palette.accent} />
          <stop offset="100%" stopColor={isLegendary ? '#F9E076' : palette.metal} />
        </linearGradient>

        {/* Iridescent / Aurora Overlay */}
        <linearGradient id={`${uid}-aurora`} x1="40" y1="50" x2="250" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F9D5E5" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#E6D9FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#D5F5E3" stopOpacity="0.55" />
        </linearGradient>

        {/* Soft Luxury Drop Shadow */}
        <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor={isLegendary ? '#D4AF37' : '#EC78A7'} floodOpacity="0.28" />
        </filter>
      </defs>

      {/* Ambient Aura Ring for Rare+ */}
      {(isRare || isSuperRare || isLegendary) && (
        <ellipse
          cx="142"
          cy="118"
          rx="116"
          ry="64"
          fill={`url(#${uid}-aurora)`}
          opacity={isLegendary ? 0.65 : 0.4}
        />
      )}

      {/* Ground Contact Shadow */}
      <ellipse cx="142" cy="182" rx="108" ry="11" fill="#49333F" opacity="0.10" />

      <g filter={`url(#${uid}-shadow)`}>
        {/* Back Angel Wing Attachment (Super Rare / Legendary or Wing Charm) */}
        {(isSuperRare || isLegendary || traits.charmIdx === 2) && (
          <g transform="translate(36, 48)">
            <path
              d="M36 46 C10 34, -4 14, 6 2 C18 12, 30 22, 42 30 C24 14, 18 0, 28 -8 C38 4, 46 18, 52 28 Z"
              fill={isLegendary ? `url(#${uid}-metal)` : '#FFFFFF'}
              stroke={palette.metal}
              strokeWidth="1.5"
            />
            <path
              d="M34 44 C16 36, 8 24, 14 16 C22 22, 30 28, 38 34"
              stroke={palette.accent}
              strokeWidth="1.2"
              opacity="0.7"
            />
          </g>
        )}

        {/* Main Sneaker Upper Silhouette */}
        <path
          d={`M 48 ${heelTopY}
              C 62 ${heelTopY + 12}, 84 ${collarTopY + 18}, 102 ${collarTopY}
              L 124 ${collarTopY + 6}
              C 150 ${collarTopY + 34}, 190 ${collarTopY + 52}, 232 114
              C 250 122, 256 136, 250 148
              L 42 148
              C 34 134, 36 96, 48 ${heelTopY} Z`}
          fill={`url(#${uid}-body)`}
          stroke={isLegendary ? `url(#${uid}-metal)` : palette.metal}
          strokeWidth={isLegendary ? '2.5' : '1.8'}
          strokeLinejoin="round"
        />

        {/* Iridescent / Pattern Layer */}
        {traits.patternIdx === 1 && (
          /* Quilted Diamond Stitching */
          <g stroke={palette.accent} strokeWidth="0.9" opacity="0.32">
            <path d="M72 112 L96 138 M94 104 L122 138 M118 106 L148 138 M144 112 L172 138" />
            <path d="M102 104 L74 138 M128 106 L98 138 M152 112 L124 138 M176 118 L150 138" />
          </g>
        )}
        {traits.patternIdx === 3 && (
          /* Star Dust Sparkles */
          <g fill={isLegendary ? '#D4AF37' : palette.accent} opacity="0.65">
            <circle cx="92" cy="116" r="2" />
            <circle cx="114" cy="126" r="1.6" />
            <circle cx="136" cy="114" r="2.2" />
            <circle cx="158" cy="128" r="1.5" />
            <circle cx="182" cy="122" r="2" />
          </g>
        )}

        {/* Sculpted Heel Counter */}
        <path
          d={`M 48 ${heelTopY}
              C 60 ${heelTopY + 18}, 74 ${heelTopY + 38}, 78 148
              L 42 148
              C 35 132, 37 96, 48 ${heelTopY} Z`}
          fill={palette.sub}
          stroke={palette.metal}
          strokeWidth="1.4"
        />

        {/* Toe Cap Overlay */}
        <path
          d={
            traits.toeIdx === 2
              ? 'M 192 148 C 198 122, 218 112, 236 116 C 250 123, 255 137, 250 148 Z'
              : 'M 202 148 C 206 128, 222 116, 238 118 C 250 124, 255 137, 250 148 Z'
          }
          fill={isLegendary ? `url(#${uid}-metal)` : palette.sub}
          opacity={isLegendary ? 0.85 : 0.92}
          stroke={palette.metal}
          strokeWidth="1.3"
        />

        {/* Side Couture Panel & Piping */}
        <path
          d="M 82 116 C 112 104, 152 110, 186 134 C 162 142, 114 142, 82 134 Z"
          fill={traits.finishIdx === 1 ? `url(#${uid}-aurora)` : '#FFFFFF'}
          opacity="0.88"
          stroke={isLegendary ? '#D4AF37' : palette.accent}
          strokeWidth="1.5"
        />

        {/* Multi-Layered Luxury Midsole & Outsole */}
        <path
          d={`M 36 146
              L 254 146
              C 260 152, 258 ${soleBottomY}, 246 ${soleBottomY}
              C 202 ${soleBottomY + 4}, 168 ${soleBottomY - 4}, 134 ${soleBottomY}
              C 96 ${soleBottomY + 4}, 64 ${soleBottomY + 2}, 40 ${soleBottomY}
              C 32 ${soleBottomY - 2}, 31 152, 36 146 Z`}
          fill={palette.sole}
          stroke={isLegendary ? '#D4AF37' : palette.metal}
          strokeWidth={isLegendary ? '2.2' : '1.6'}
        />

        {/* Metallic / Gold Sole Accent Line */}
        <path
          d={`M 42 ${soleBottomY - 6} C 98 ${soleBottomY - 3}, 178 ${soleBottomY - 8}, 248 ${soleBottomY - 5}`}
          stroke={isLegendary ? `url(#${uid}-metal)` : palette.accent}
          strokeWidth={isLegendary ? '3.2' : '2.2'}
          strokeLinecap="round"
        />

        {/* Air Crystal Window in Sole (for Sole Style 2 or Rare+) */}
        {(traits.soleIdx === 2 || isRare || isSuperRare || isLegendary) && (
          <rect
            x="64"
            y="150"
            width="42"
            height="7"
            rx="3.5"
            fill={palette.gem}
            stroke={palette.metal}
            strokeWidth="1"
          />
        )}

        {/* Lacing System & Satin Ribbons */}
        <g stroke={isLegendary ? '#D4AF37' : palette.accent} strokeWidth="3" strokeLinecap="round">
          <line x1="126" y1={collarTopY + 14} x2="144" y2={collarTopY + 10} />
          <line x1="138" y1={collarTopY + 25} x2="156" y2={collarTopY + 20} />
          <line x1="151" y1={collarTopY + 36} x2="169" y2={collarTopY + 31} />
          <line x1="164" y1={collarTopY + 47} x2="182" y2={collarTopY + 42} />
        </g>

        {/* Couture Ribbon Bow on Tongue */}
        {(traits.laceIdx === 0 || traits.laceIdx === 3) && (
          <g transform={`translate(126, ${collarTopY - 2})`}>
            <path
              d="M0 6 C-14 -6, -22 8, -4 10 C-18 16, -8 24, 2 12 C12 24, 22 16, 8 10 C26 8, 18 -6, 4 6 Z"
              fill={palette.accent}
              stroke="#FFFFFF"
              strokeWidth="1"
            />
            <circle cx="2" cy="9" r="3.5" fill={isLegendary ? '#D4AF37' : '#FFFFFF'} />
          </g>
        )}

        {/* Royal Crown Accessory on Collar (Legendary or Crown Charm) */}
        {(isLegendary || traits.charmIdx === 3) && (
          <g transform={`translate(96, ${collarTopY - 18})`}>
            <path
              d="M2 16 L0 4 L8 10 L14 0 L20 10 L28 4 L26 16 Z"
              fill={`url(#${uid}-metal)`}
              stroke="#8C6218"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="11" r="2" fill={palette.accent} />
          </g>
        )}

        {/* Signature Side Gemstone / Heart / Pearl Medallion */}
        <g transform="translate(128, 123)">
          {traits.charmIdx === 0 ? (
            /* Heart Gemstone */
            <path
              d="M0 4 C-4 -2, -11 2, -6 8 L0 14 L6 8 C11 2, 4 -2, 0 4 Z"
              fill={palette.accent}
              stroke={isLegendary ? '#D4AF37' : '#FFFFFF'}
              strokeWidth="1.4"
            />
          ) : (
            /* Faceted Crystal / Pearl Cabochon */
            <g>
              <circle
                cx="0"
                cy="6"
                r="7.5"
                fill={palette.gem}
                stroke={isLegendary ? '#D4AF37' : palette.metal}
                strokeWidth="2"
              />
              <circle cx="-2.2" cy="3.8" r="2.2" fill="#FFFFFF" opacity="0.85" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
});

// MKT ART V3: app-only design preview, never changes minted metadata.
const SneakerSVG = React.memo(({ spec, size = 220, className = '' }) => {
  const { designId, rarity, palette, traits } = spec;
  const uid = `snk-${designId}-${Math.round(size)}`;
  const isLegendary = rarity === 'LEGENDARY';
  const isSuperRare = rarity === 'SUPER RARE';
  const isRare = rarity === 'RARE';

  // Upper collar height variation
  const collarTopY = traits.silhouetteIdx === 2 ? 42 : traits.silhouetteIdx === 1 ? 56 : 68;
  const heelTopY = traits.silhouetteIdx === 2 ? 46 : traits.silhouetteIdx === 1 ? 60 : 72;

  // Sole thickness variation
  const soleBottomY = traits.soleIdx === 1 ? 168 : 160;

  return (
    <svg
      width={size}
      height={size * 0.78}
      viewBox="0 0 280 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none overflow-visible ${className}`}
      role="img"
      aria-label={`${spec.name} (${spec.formattedId})`}
    >
      <defs>
        {/* Pearl / Silk Main Body Gradient */}
        <linearGradient id={`${uid}-body`} x1="30" y1="40" x2="240" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor={palette.main} />
          <stop offset="100%" stopColor={palette.sub} />
        </linearGradient>

        {/* Metallic / 24K Gold / Rose Gold / Silver Gradient */}
        <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="280" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isLegendary ? '#FFF3B0' : '#FFFFFF'} />
          <stop offset="35%" stopColor={palette.metal} />
          <stop offset="70%" stopColor={isLegendary ? '#AA771C' : palette.accent} />
          <stop offset="100%" stopColor={isLegendary ? '#F9E076' : palette.metal} />
        </linearGradient>

        {/* Iridescent / Aurora Overlay */}
        <linearGradient id={`${uid}-aurora`} x1="40" y1="50" x2="250" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F9D5E5" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#E6D9FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#D5F5E3" stopOpacity="0.55" />
        </linearGradient>

        {/* Soft Luxury Drop Shadow */}
        <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor={isLegendary ? '#D4AF37' : '#EC78A7'} floodOpacity="0.28" />
        </filter>
      </defs>

      {/* Ambient Aura Ring for Rare+ */}
      {(isRare || isSuperRare || isLegendary) && (
        <ellipse
          cx="142"
          cy="118"
          rx="116"
          ry="64"
          fill={`url(#${uid}-aurora)`}
          opacity={isLegendary ? 0.65 : 0.4}
        />
      )}

      {/* Ground Contact Shadow */}
      <ellipse cx="142" cy="182" rx="108" ry="11" fill="#49333F" opacity="0.10" />

      <g filter={`url(#${uid}-shadow)`}>
        {/* Back Angel Wing Attachment (Super Rare / Legendary or Wing Charm) */}
        {(isSuperRare || isLegendary || traits.charmIdx === 2) && (
          <g transform="translate(36, 48)">
            <path
              d="M36 46 C10 34, -4 14, 6 2 C18 12, 30 22, 42 30 C24 14, 18 0, 28 -8 C38 4, 46 18, 52 28 Z"
              fill={isLegendary ? `url(#${uid}-metal)` : '#FFFFFF'}
              stroke={palette.metal}
              strokeWidth="1.5"
            />
            <path
              d="M34 44 C16 36, 8 24, 14 16 C22 22, 30 28, 38 34"
              stroke={palette.accent}
              strokeWidth="1.2"
              opacity="0.7"
            />
          </g>
        )}

        {/* Main Sneaker Upper Silhouette */}
        <path
          d={`M 48 ${heelTopY}
              C 62 ${heelTopY + 12}, 84 ${collarTopY + 18}, 102 ${collarTopY}
              L 124 ${collarTopY + 6}
              C 150 ${collarTopY + 34}, 190 ${collarTopY + 52}, 232 114
              C 250 122, 256 136, 250 148
              L 42 148
              C 34 134, 36 96, 48 ${heelTopY} Z`}
          fill={`url(#${uid}-body)`}
          stroke={isLegendary ? `url(#${uid}-metal)` : palette.metal}
          strokeWidth={isLegendary ? '2.5' : '1.8'}
          strokeLinejoin="round"
        />

        {/* Iridescent / Pattern Layer */}
        {traits.patternIdx === 1 && (
          /* Quilted Diamond Stitching */
          <g stroke={palette.accent} strokeWidth="0.9" opacity="0.32">
            <path d="M72 112 L96 138 M94 104 L122 138 M118 106 L148 138 M144 112 L172 138" />
            <path d="M102 104 L74 138 M128 106 L98 138 M152 112 L124 138 M176 118 L150 138" />
          </g>
        )}
        {traits.patternIdx === 3 && (
          /* Star Dust Sparkles */
          <g fill={isLegendary ? '#D4AF37' : palette.accent} opacity="0.65">
            <circle cx="92" cy="116" r="2" />
            <circle cx="114" cy="126" r="1.6" />
            <circle cx="136" cy="114" r="2.2" />
            <circle cx="158" cy="128" r="1.5" />
            <circle cx="182" cy="122" r="2" />
          </g>
        )}

        {/* Sculpted Heel Counter */}
        <path
          d={`M 48 ${heelTopY}
              C 60 ${heelTopY + 18}, 74 ${heelTopY + 38}, 78 148
              L 42 148
              C 35 132, 37 96, 48 ${heelTopY} Z`}
          fill={palette.sub}
          stroke={palette.metal}
          strokeWidth="1.4"
        />

        {/* Toe Cap Overlay */}
        <path
          d={
            traits.toeIdx === 2
              ? 'M 192 148 C 198 122, 218 112, 236 116 C 250 123, 255 137, 250 148 Z'
              : 'M 202 148 C 206 128, 222 116, 238 118 C 250 124, 255 137, 250 148 Z'
          }
          fill={isLegendary ? `url(#${uid}-metal)` : palette.sub}
          opacity={isLegendary ? 0.85 : 0.92}
          stroke={palette.metal}
          strokeWidth="1.3"
        />

        {/* Side Couture Panel & Piping */}
        <path
          d="M 82 116 C 112 104, 152 110, 186 134 C 162 142, 114 142, 82 134 Z"
          fill={traits.finishIdx === 1 ? `url(#${uid}-aurora)` : '#FFFFFF'}
          opacity="0.88"
          stroke={isLegendary ? '#D4AF37' : palette.accent}
          strokeWidth="1.5"
        />

        {/* Multi-Layered Luxury Midsole & Outsole */}
        <path
          d={`M 36 146
              L 254 146
              C 260 152, 258 ${soleBottomY}, 246 ${soleBottomY}
              C 202 ${soleBottomY + 4}, 168 ${soleBottomY - 4}, 134 ${soleBottomY}
              C 96 ${soleBottomY + 4}, 64 ${soleBottomY + 2}, 40 ${soleBottomY}
              C 32 ${soleBottomY - 2}, 31 152, 36 146 Z`}
          fill={palette.sole}
          stroke={isLegendary ? '#D4AF37' : palette.metal}
          strokeWidth={isLegendary ? '2.2' : '1.6'}
        />

        {/* Metallic / Gold Sole Accent Line */}
        <path
          d={`M 42 ${soleBottomY - 6} C 98 ${soleBottomY - 3}, 178 ${soleBottomY - 8}, 248 ${soleBottomY - 5}`}
          stroke={isLegendary ? `url(#${uid}-metal)` : palette.accent}
          strokeWidth={isLegendary ? '3.2' : '2.2'}
          strokeLinecap="round"
        />

        {/* Air Crystal Window in Sole (for Sole Style 2 or Rare+) */}
        {(traits.soleIdx === 2 || isRare || isSuperRare || isLegendary) && (
          <rect
            x="64"
            y="150"
            width="42"
            height="7"
            rx="3.5"
            fill={palette.gem}
            stroke={palette.metal}
            strokeWidth="1"
          />
        )}

        {/* Lacing System & Satin Ribbons */}
        <g stroke={isLegendary ? '#D4AF37' : palette.accent} strokeWidth="3" strokeLinecap="round">
          <line x1="126" y1={collarTopY + 14} x2="144" y2={collarTopY + 10} />
          <line x1="138" y1={collarTopY + 25} x2="156" y2={collarTopY + 20} />
          <line x1="151" y1={collarTopY + 36} x2="169" y2={collarTopY + 31} />
          <line x1="164" y1={collarTopY + 47} x2="182" y2={collarTopY + 42} />
        </g>

        {/* Couture Ribbon Bow on Tongue */}
        {(traits.laceIdx === 0 || traits.laceIdx === 3) && (
          <g transform={`translate(126, ${collarTopY - 2})`}>
            <path
              d="M0 6 C-14 -6, -22 8, -4 10 C-18 16, -8 24, 2 12 C12 24, 22 16, 8 10 C26 8, 18 -6, 4 6 Z"
              fill={palette.accent}
              stroke="#FFFFFF"
              strokeWidth="1"
            />
            <circle cx="2" cy="9" r="3.5" fill={isLegendary ? '#D4AF37' : '#FFFFFF'} />
          </g>
        )}

        {/* Royal Crown Accessory on Collar (Legendary or Crown Charm) */}
        {(isLegendary || traits.charmIdx === 3) && (
          <g transform={`translate(96, ${collarTopY - 18})`}>
            <path
              d="M2 16 L0 4 L8 10 L14 0 L20 10 L28 4 L26 16 Z"
              fill={`url(#${uid}-metal)`}
              stroke="#8C6218"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="11" r="2" fill={palette.accent} />
          </g>
        )}

        {/* Signature Side Gemstone / Heart / Pearl Medallion */}
        <g transform="translate(128, 123)">
          {traits.charmIdx === 0 ? (
            /* Heart Gemstone */
            <path
              d="M0 4 C-4 -2, -11 2, -6 8 L0 14 L6 8 C11 2, 4 -2, 0 4 Z"
              fill={palette.accent}
              stroke={isLegendary ? '#D4AF37' : '#FFFFFF'}
              strokeWidth="1.4"
            />
          ) : (
            /* Faceted Crystal / Pearl Cabochon */
            <g>
              <circle
                cx="0"
                cy="6"
                r="7.5"
                fill={palette.gem}
                stroke={isLegendary ? '#D4AF37' : palette.metal}
                strokeWidth="2"
              />
              <circle cx="-2.2" cy="3.8" r="2.2" fill="#FFFFFF" opacity="0.85" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
});

// ----------------------------------------------------------------------------
// 4. HAVERSINE DISTANCE & ANTI-CHEAT GPS VALIDATION ENGINE
// ----------------------------------------------------------------------------
function calculateHaversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth radius in meters
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function validateSolanaBase58Address(address) {
  if (!address || typeof address !== 'string') return false;
  const base58Regex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  return base58Regex.test(address.trim());
}

// ----------------------------------------------------------------------------
// 5. MAIN APPLICATION COMPONENT
// ----------------------------------------------------------------------------
// Devnet read-only balance lookup. No keypair, signing, or transaction submission.
async function balanceRpc(endpoint, method, params) {
  const res = await fetch(endpoint, {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({jsonrpc:'2.0', id:1, method, params}),
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json();
  if (!res.ok || data.error || !data.result) throw new Error('RPC ' + method + ' failed');
  return data.result;
}
async function tokenAmount(endpoint, owner, mint, decimals) {
  const result = await balanceRpc(endpoint, 'getTokenAccountsByOwner', [owner, {mint}, {encoding:'jsonParsed', commitment:'confirmed'}]);
  if (!Array.isArray(result.value)) throw new Error('Invalid RPC response');
  let raw = 0n;
  for (const entry of result.value) {
    const info = entry?.account?.data?.parsed?.info;
    const amount = info?.tokenAmount;
    if (info?.mint !== mint || info?.owner !== owner || amount?.decimals !== decimals || !/^\d+$/.test(amount?.amount ?? '')) throw new Error('Invalid token account');
    raw += BigInt(amount.amount);
  }
  const scale = 10n ** BigInt(decimals);
  const frac = (raw % scale).toString().padStart(decimals, '0').replace(/0+$/, '');
  return (raw / scale).toString() + (frac ? '.' + frac : '');
}
function DevnetBalanceLookup() {
  const [address, setAddress] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const lookup = async (event) => {
    event.preventDefault();
    if (busy) return;
    const owner = address.trim();
    setResult(null); setError('');
    try { if (bs58.decode(owner).length !== 32) throw new Error(); }
    catch { setError('Solanaの公開ウォレットアドレスを確認してください。'); return; }
    setBusy(true);
    try {
      const endpoint = SOLANA_NETWORKS.devnet.rpc;
      const [sol, mkt, mkw] = await Promise.all([
        balanceRpc(endpoint, 'getBalance', [owner, {commitment:'confirmed'}]),
        tokenAmount(endpoint, owner, MKT_TOKEN_META.devnetMintAddress, 9),
        tokenAmount(endpoint, owner, MKW_TOKEN_META.devnetMintAddress, 6),
      ]);
      if (!Number.isSafeInteger(sol.value) || sol.value < 0) throw new Error('Invalid SOL balance');
      setResult({owner, sol:(sol.value/1e9).toFixed(9), mkt, mkw, time:new Date().toLocaleString('ja-JP')});
    } catch { setError('残高を取得できませんでした。通信状況・公開アドレスを確認して再試行してください。'); }
    finally { setBusy(false); }
  };
  return <section className="bg-white/95 rounded-3xl p-5 border border-[#F5B8D0] space-y-3">
    <h3 className="font-extrabold text-sm">Devnet テスト残高照会</h3>
    <p className="text-xs text-[#49333F]/75">公開アドレスのみ使用する読み取り専用機能です。ウォレット接続・入金・送金ではありません。</p>
    <form onSubmit={lookup} className="space-y-2">
      <label className="block text-xs font-bold" htmlFor="devnet-owner">Solana公開ウォレットアドレス</label>
      <input id="devnet-owner" value={address} disabled={busy} onChange={e=>{setAddress(e.target.value);setResult(null);setError('');}} placeholder="solana address の結果を貼り付け" autoCapitalize="none" autoComplete="off" spellCheck={false} className="w-full px-3 py-3 rounded-xl border border-[#F5B8D0] bg-[#FFF5F8] font-mono text-xs" />
      <button type="submit" disabled={busy || !address.trim()} className="w-full py-3 rounded-full bg-[#EC78A7] text-white text-xs font-bold disabled:opacity-50">{busy ? '取得中…' : '残高を取得・更新'}</button>
    </form>
    {error && <p role="alert" className="text-xs text-rose-700">{error}</p>}
    {result && <div className="space-y-2" aria-live="polite">
      <p className="text-[10px] break-all">照会先: {result.owner}</p>
      {[['SOL',result.sol],['MKT',result.mkt],['MKW',result.mkw]].map(([symbol,value])=><div key={symbol} className="flex justify-between items-center border-t border-[#F5B8D0]/60 py-2 gap-2"><span className="font-bold text-xs">{symbol}</span><span className="font-black text-base break-all text-right">{value}</span></div>)}
      <p className="text-[10px] text-[#49333F]/60">取得日時: {result.time} / Devnet / 金銭的価値なし</p>
    </div>}
  </section>;
}

// Test transfers only: sign locally with the connected wallet and broadcast ONLY to Devnet.
function DevnetTransfer({ network, walletSubTab, walletState, connectedProvider, onRefresh, setParentBusy }) {
  const [asset, setAsset] = useState('MKW');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const lock = useRef(false);
  const diagnosticKey = `mkt-devnet-transfer-v2:${walletState.publicKey || 'none'}`;
  const [diagnostic, setDiagnostic] = useState(() => { try { return JSON.parse(localStorage.getItem(diagnosticKey) || 'null'); } catch { return null; } });
  const recordDiagnostic = (text, signature = null) => {
    const entry = {text, signature, time: new Date().toLocaleString('ja-JP')};
    try { localStorage.setItem(diagnosticKey, JSON.stringify(entry)); } catch (_) {}
    setDiagnostic(entry);
  };
  const allowed = network === 'devnet' && walletSubTab === 'vault' && walletState.connected && !!walletState.verifiedSignature;
  const pendingPrior = !!diagnostic?.signature && /送信開始|未確定/.test(diagnostic.text || '');
  const checkPrior = async () => {
    if (!pendingPrior || busy || lock.current) return;
    lock.current = true; setBusy(true);
    try {
      const connection = new Connection(SOLANA_NETWORKS.devnet.rpc, 'confirmed');
      const status = (await connection.getSignatureStatuses([diagnostic.signature], {searchTransactionHistory:true})).value[0];
      if (status?.err) recordDiagnostic('ブロックチェーン上で取引が失敗しました。', diagnostic.signature);
      else if (status?.confirmationStatus === 'confirmed' || status?.confirmationStatus === 'finalized') {
        recordDiagnostic('Devnetで送金が確認されました。', diagnostic.signature);
        await onRefresh(walletState.publicKey);
      } else recordDiagnostic('取引結果が未確定です。再送せず取引IDを確認してください。', diagnostic.signature);
    } catch (_) { recordDiagnostic('取引結果が未確定です。通信エラー。再送せず取引IDを確認してください。', diagnostic.signature); }
    finally { lock.current = false; setBusy(false); }
  };
  const send = async (e) => {
    e.preventDefault();
    if (!allowed || lock.current || result?.signature || pendingPrior) return;
    lock.current = true; setBusy(true); setParentBusy(true); setResult(null);
    let signature = null, submitted = false;
    try {
      const target = connectedProvider.current;
      if (!target) throw new Error('ウォレットを再接続してください。');
      const owner = new PublicKey(walletState.publicKey);
      const dest = new PublicKey(recipient.trim());
      if (!PublicKey.isOnCurve(dest.toBytes()) || dest.equals(owner)) throw new Error('自分以外のSolanaウォレット公開アドレスを指定してください。');
      const meta = asset === 'MKT' ? MKT_TOKEN_META : asset === 'MKW' ? MKW_TOKEN_META : null;
      const decimals = meta ? meta.decimals : 9;
      if (!/^\d+(\.\d+)?$/.test(amount) || amount.length > 32) throw new Error('数量を正しく入力してください。');
      const [whole, fraction = ''] = amount.split('.');
      if (fraction.length > decimals) throw new Error(`小数点以下は${decimals}桁までです。`);
      const raw = BigInt(whole) * 10n ** BigInt(decimals) + BigInt((fraction.padEnd(decimals, '0') || '0'));
      if (raw <= 0n || raw > 18446744073709551615n) throw new Error('送金数量が範囲外です。');
      const connection = new Connection(SOLANA_NETWORKS.devnet.rpc, 'confirmed');
      const destinationInfo = await connection.getAccountInfo(dest, 'confirmed');
      if (destinationInfo && !destinationInfo.owner.equals(SystemProgram.programId)) throw new Error('送金先には通常のウォレット公開アドレスを指定してください。');
      const tx = new Transaction();
      tx.feePayer = owner;
      // Explicit bounded compute budget prevents Phantom from adding its own priority-fee instructions.
      tx.add(ComputeBudgetProgram.setComputeUnitLimit({units: 100000}));
      tx.add(ComputeBudgetProgram.setComputeUnitPrice({microLamports: 1000}));
      let rent = 0;
      if (!meta) {
        if (raw > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('SOL数量が大きすぎます。');
        tx.add(SystemProgram.transfer({fromPubkey:owner,toPubkey:dest,lamports:Number(raw)}));
      } else {
        const mint = new PublicKey(meta.devnetMintAddress);
        const sourceAta = getAssociatedTokenAddressSync(mint,owner);
        const destinationAta = getAssociatedTokenAddressSync(mint,dest);
        const source = await getAccount(connection, sourceAta, 'confirmed');
        if (!source.owner.equals(owner) || !source.mint.equals(mint) || source.amount < raw || source.isFrozen) throw new Error('送金元のトークン残高が不足しているか、利用できません。');
        const mintData = await getMint(connection,mint,'confirmed');
        if (mintData.decimals !== decimals) throw new Error('トークン設定が一致しません。');
        if (!(await connection.getAccountInfo(destinationAta,'confirmed'))) rent = await connection.getMinimumBalanceForRentExemption(165,'confirmed');
        tx.add(createAssociatedTokenAccountIdempotentInstruction(owner,destinationAta,dest,mint));
        tx.add(createTransferCheckedInstruction(sourceAta,mint,destinationAta,owner,raw,decimals));
      }
      const latest = await connection.getLatestBlockhash('confirmed');
      tx.recentBlockhash = latest.blockhash;
      const fee = (await connection.getFeeForMessage(tx.compileMessage(),'confirmed')).value;
      if (fee == null) throw new Error('手数料を取得できませんでした。');
      const solNeeded = BigInt(fee + rent) + (meta ? 0n : raw);
      if (BigInt(await connection.getBalance(owner,'confirmed')) < solNeeded) throw new Error('送金額または手数料用のテストSOLが不足しています。');
      if (connectedProvider.current !== target) throw new Error('ウォレットが変更されました。');
      const message = tx.serializeMessage();
      recordDiagnostic('ウォレットの署名待ち。送信前です。');
      let signed;
      if (target.standard) {
        const feature = target.provider.features['solana:signTransaction'];
        const account = target.provider.accounts.find(a => a.address === owner.toBase58() && a.chains.includes('solana:devnet'));
        if (!feature || !account || !feature.supportedTransactionVersions.includes('legacy')) throw new Error('このウォレットはDevnetのトランザクション署名に対応していません。');
        const [output] = await feature.signTransaction({account,chain:'solana:devnet',transaction:new Uint8Array(tx.serialize({requireAllSignatures:false,verifySignatures:false}))});
        signed = Transaction.from(output.signedTransaction);
      } else {
        if (target.provider.publicKey?.toString() !== owner.toBase58() || typeof target.provider.signTransaction !== 'function') throw new Error('ウォレットのアカウントを確認して再接続してください。');
        signed = await target.provider.signTransaction(tx);
      }
      if (connectedProvider.current !== target) throw new Error('署名中にウォレット接続が変化しました。送信を中止しました。');
      if (!signed?.signature || !signed.verifySignatures()) throw new Error('有効な取引署名を取得できませんでした。送信を中止しました。');
      if (!nacl.verify(new Uint8Array(message),new Uint8Array(signed.serializeMessage()))) throw new Error('Phantomが取引内容を変更したため、安全確認で送信を中止しました。');
      signature = bs58.encode(new Uint8Array(signed.signature));
      // Never use a wallet broadcast method: the destination RPC is explicitly Devnet.
      const bytes = signed.serialize();
      submitted = true;
      recordDiagnostic('署名検証済み。Devnetへ送信開始。結果確認まで再送しないでください。', signature);
      const returned = await connection.sendRawTransaction(bytes,{skipPreflight:false,preflightCommitment:'confirmed',maxRetries:0});
      if (returned !== signature) throw new Error('RPCの取引IDが一致しません。');
      setResult({signature,text:'送信済み。ブロックチェーンの確認中です。',kind:'pending'});
      for (let i=0;i<15;i++) {
        const status = (await connection.getSignatureStatuses([signature],{searchTransactionHistory:true})).value[0];
        if (status?.err) { recordDiagnostic('ブロックチェーン上で取引が失敗しました。', signature); setResult({signature,text:'ブロックチェーン上で取引が失敗しました。',kind:'error'}); return; }
        if (status?.confirmationStatus === 'confirmed' || status?.confirmationStatus === 'finalized') {
          recordDiagnostic('Devnetで送金が確認されました。', signature);
          setResult({signature,text:'Devnetで送金が確認されました。',kind:'success'});
          if (connectedProvider.current === target) await onRefresh(owner.toBase58());
          return;
        }
        await new Promise(resolve=>setTimeout(resolve,1500));
      }
      throw new Error('確認結果を取得できませんでした。');
    } catch (err) {
      recordDiagnostic(submitted ? '取引結果が未確定です。再送せず取引IDを確認してください。' : (err?.message || '署名または送金準備に失敗しました。'), submitted ? signature : null);
      setResult({signature:submitted?signature:null,kind:'error',text:submitted?'取引結果が未確定です。再送せず、下の取引IDから確認してください。':(err?.message || '署名または送金準備に失敗しました。')});
    } finally {lock.current=false;setBusy(false);setParentBusy(false);}
  };
  return <form onSubmit={send} className="space-y-3">
    <p className="text-xs font-bold text-amber-800 bg-amber-50 rounded-xl p-3">Devnetテスト送金専用。実資金は禁止。Spendingには専用の入出金画面を使ってください。</p>
    {!allowed && <p className="text-xs text-rose-700">Solana Devnetに切り替え、ウォレットを接続してVaultから操作してください。</p>}
    <label className="block text-xs font-bold">送金する通貨<select disabled={!allowed||busy||!!result?.signature} className="w-full mt-1 rounded-xl border border-[#F5B8D0] bg-[#FFF5F8] p-3" value={asset} onChange={e=>setAsset(e.target.value)}><option>SOL</option><option>MKT</option><option>MKW</option></select></label>
    <label className="block text-xs font-bold">送金先の公開ウォレットアドレス<input disabled={!allowed||busy||!!result?.signature} required value={recipient} onChange={e=>setRecipient(e.target.value)} autoCapitalize="none" autoComplete="off" spellCheck={false} className="w-full mt-1 rounded-xl border border-[#F5B8D0] bg-[#FFF5F8] p-3 font-mono" placeholder="Solanaの公開アドレス"/></label>
    <label className="block text-xs font-bold">数量 ({asset})<input disabled={!allowed||busy||!!result?.signature} required inputMode="decimal" value={amount} onChange={e=>setAmount(e.target.value)} className="w-full mt-1 rounded-xl border border-[#F5B8D0] bg-[#FFF5F8] p-3" placeholder="1"/></label>
    <p className="text-[11px] text-[#49333F]/75">送金にはウォレットで取引の承認が必要です。テストSOLの手数料・必要に応じて受取口座作成費がかかります。</p>
    <button type="submit" disabled={!allowed||busy||!!result?.signature||pendingPrior} className="w-full rounded-full bg-[#EC78A7] text-white font-bold text-xs py-3 disabled:opacity-50">{busy?'処理中…':'ウォレットで確認してテスト送金'}</button>
    {diagnostic && <div className="p-3 rounded-xl bg-slate-50 text-xs break-all" role="status"><b>前回・現在の処理記録</b><p>{diagnostic.time}：{diagnostic.text}</p>{diagnostic.signature && <a href={`https://explorer.solana.com/tx/${diagnostic.signature}?cluster=devnet`} target="_blank" rel="noreferrer" className="underline block mt-2">取引IDを確認</a>}{pendingPrior && <p>二重送金防止のため、結果未確定の間は送金を停止しています。</p>}{pendingPrior && <button type="button" disabled={busy} onClick={checkPrior} className="underline mt-2">取引結果を再確認する</button>}</div>}
    {result && <div role="status" className={`p-3 rounded-xl text-xs break-all ${result.kind==='success'?'bg-emerald-50 text-emerald-800':'bg-amber-50 text-amber-900'}`}><p>{result.text}</p>{result.signature && <a href={`https://explorer.solana.com/tx/${result.signature}?cluster=devnet`} target="_blank" rel="noreferrer" className="underline block mt-2">Solana Explorerで取引を確認</a>}</div>}
  </form>;
}

// Devnet-only direct Raydium CPMM swap. No external trade API or private keys.
const SWAP_POOLS = {
  MKT: 'F7FrRawd2MGoK2LSTVF7FHsfuqFvmscqKuJBZkjfawR3',
  MKW: '3SDKG9q8MK9xWjPCw6oZ7gq8ydcXeU4edYseU36qqRgz',
};
const SWAP_PROGRAM = 'DRaycpLY18LhpbydsBWbVJtxpNv9oXPgjRSfpF2bWpYb';
const swapDecimals = a => a === 'MKW' ? 6 : 9;
const swapMint = a => a === 'SOL' ? NATIVE_MINT : new PublicKey(a === 'MKT' ? MKT_TOKEN_META.devnetMintAddress : MKW_TOKEN_META.devnetMintAddress);
function swapRaw(s, decimals) {
  if (!/^\d+(\.\d+)?$/.test(s) || s.length > 32) throw new Error('数量を正しく入力してください。');
  const [w,f=''] = s.split('.');
  if (f.length > decimals) throw new Error(`小数点以下は${decimals}桁までです。`);
  const raw = BigInt(w)*10n**BigInt(decimals)+BigInt(f.padEnd(decimals,'0')||'0');
  if (raw <= 0n || raw > 18446744073709551615n) throw new Error('数量が範囲外です。');
  return raw;
}
function swapFormat(raw, decimals) {
  const s = raw.toString().padStart(decimals+1,'0');
  return s.slice(0,-decimals)+(s.slice(-decimals).replace(/0+$/,'') ? '.'+s.slice(-decimals).replace(/0+$/,'') : '');
}
const swapConnection = () => new Connection(SOLANA_NETWORKS.devnet.rpc,'confirmed');
async function readDevnetSwap(connection, from, to, amount) {
  if (!['SOL:MKT','MKT:SOL','SOL:MKW','MKW:SOL'].includes(`${from}:${to}`)) throw new Error('この交換ペアには対応していません。');
  const raw = swapRaw(amount,swapDecimals(from));
  const pool = new PublicKey(SWAP_POOLS[from==='SOL'?to:from]);
  const program = new PublicKey(SWAP_PROGRAM);
  const info = await connection.getAccountInfo(pool,'confirmed');
  if (!info || !info.owner.equals(program) || info.data.length !== 637 || !info.data.subarray(0,8).equals(Buffer.from([247,237,227,245,215,195,222,70]))) throw new Error('DevnetのCPMMプールを検証できません。');
  const d = info.data;
  const pk = offset => new PublicKey(d.subarray(offset,offset+32));
  const config = pk(8), vaults = [pk(72),pk(104)], mints = [pk(168),pk(200)], observation=pk(296);
  const authority = PublicKey.findProgramAddressSync([Buffer.from('vault_and_lp_mint_auth_seed')],program)[0];
  if ((d[329]&4) || d.readBigUInt64LE(373)>BigInt(Math.floor(Date.now()/1000))) throw new Error('現在このプールは交換できません。');
  // Only legacy SPL, original no-creator-fee pool layout is supported.
  if (d[390] !== 0 || !pk(232).equals(TOKEN_PROGRAM_ID) || !pk(264).equals(TOKEN_PROGRAM_ID)) throw new Error('未対応のトークンプログラムまたは追加手数料設定です。');
  const i = mints[0].equals(swapMint(from)) ? 0 : 1, j=1-i;
  if (!mints[i].equals(swapMint(from)) || !mints[j].equals(swapMint(to)) || d[331+i]!==swapDecimals(from) || d[331+j]!==swapDecimals(to)) throw new Error('プールの通貨設定が一致しません。');
  const [cfg,v0,v1] = await Promise.all([connection.getAccountInfo(config,'confirmed'),getAccount(connection,vaults[0],'confirmed'),getAccount(connection,vaults[1],'confirmed')]);
  if (!cfg || !cfg.owner.equals(program) || cfg.data.length<20 || !cfg.data.subarray(0,8).equals(Buffer.from([218,244,33,104,203,203,43,111]))) throw new Error('プール手数料を検証できません。');
  const feeRate=cfg.data.readBigUInt64LE(12);
  if (feeRate>=1000000n) throw new Error('手数料設定が範囲外です。');
  if (![v0,v1].every((v,k)=>v.owner.equals(authority)&&v.mint.equals(mints[k])&&!v.isFrozen)) throw new Error('プール金庫の検証に失敗しました。');
  const reserves=[v0.amount-d.readBigUInt64LE(341)-d.readBigUInt64LE(357)-d.readBigUInt64LE(397),v1.amount-d.readBigUInt64LE(349)-d.readBigUInt64LE(365)-d.readBigUInt64LE(405)];
  if (reserves.some(x=>x<=0n)) throw new Error('プールに流動性がありません。');
  const fee=(raw*feeRate+999999n)/1000000n, net=raw-fee;
  const out=net*reserves[j]/(reserves[i]+net), min=out*995n/1000n;
  if (net<=0n || min<=0n) throw new Error('交換数量が小さすぎます。');
  return {raw,out,min,fee,feeRate,pool,program,config,authority,vaults,mints,observation,i,j,when:Date.now(),from,to,amount};
}
function DevnetSwap({network,walletSubTab,walletState,connectedProvider,onRefresh,setParentBusy}) {
  const [from,setFrom]=useState('SOL'), [to,setTo]=useState('MKT'), [amount,setAmount]=useState('0.001');
  const [quote,setQuote]=useState(null), [busy,setBusy]=useState(false), [loading,setLoading]=useState(false), [error,setError]=useState('');
  const lock=useRef(false), quoteSeq=useRef(0);
  const storageKey=`mkt-devnet-swap-v1:${walletState.publicKey||'none'}`;
  const [record,setRecord]=useState(()=>{try{return JSON.parse(localStorage.getItem(storageKey)||'null')}catch{return null}});
  const pending=record?.state==='pending';
  const allowed=network==='devnet'&&walletSubTab==='vault'&&walletState.connected&&!!walletState.verifiedSignature;
  const store=(state,signature,description)=>{
    const entry={state,signature,description,time:new Date().toLocaleString('ja-JP')};
    localStorage.setItem(storageKey,JSON.stringify(entry)); setRecord(entry);
  };
  const refresh=async()=>{
    if (!allowed||lock.current) return;
    const seq=++quoteSeq.current;
    setQuote(null);setError('');setLoading(true);
    try {const q=await readDevnetSwap(swapConnection(),from,to,amount);if(seq===quoteSeq.current)setQuote(q);}
    catch(e){if(seq===quoteSeq.current)setError(e.message||'レート取得に失敗しました。');}
    finally{if(seq===quoteSeq.current)setLoading(false);}
  };
  useEffect(()=>{setQuote(null);setLoading(false);setError('');const timer=setTimeout(refresh,500);return()=>{clearTimeout(timer);quoteSeq.current++;};},[from,to,amount,allowed]);
  const check=async()=>{
    if (!pending||busy||lock.current)return;
    lock.current=true;setBusy(true);setParentBusy(true);setError('');
    try{const s=(await swapConnection().getSignatureStatuses([record.signature],{searchTransactionHistory:true})).value[0];
      if(s?.err)store('failed',record.signature,'オンチェーン取引失敗。');
      else if(['confirmed','finalized'].includes(s?.confirmationStatus)){store('success',record.signature,'Devnetで交換が確認されました。');await onRefresh(walletState.publicKey);}
      else setError('結果はまだ未確定です。再送せずExplorerで確認してください。');
    }catch(e){setError(e.message||'確認できませんでした。');}finally{lock.current=false;setBusy(false);setParentBusy(false);}
  };
  const send=async(e)=>{
    e.preventDefault();if(!allowed||lock.current||pending||!quote||loading||quote.from!==from||quote.to!==to||quote.amount!==amount)return;
    lock.current=true;setBusy(true);setParentBusy(true);setError('');let signature=null,submitted=false;
    try{
      const target=connectedProvider.current;if(!target)throw new Error('ウォレットを再接続してください。');
      const owner=new PublicKey(walletState.publicKey), connection=swapConnection();
      const q=await readDevnetSwap(connection,from,to,amount);
      if(Date.now()-quote.when>30000||q.out<quote.min){setQuote(q);throw new Error('レートが更新されました。新しい数量を確認してから再度操作してください。');}
      const tx=new Transaction();tx.feePayer=owner;
      tx.add(ComputeBudgetProgram.setComputeUnitLimit({units:250000}),ComputeBudgetProgram.setComputeUnitPrice({microLamports:1000}));
      const seed='mkt'+Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('');
      const wsol=await PublicKey.createWithSeed(owner,seed,TOKEN_PROGRAM_ID);
      const rent=await connection.getMinimumBalanceForRentExemption(165,'confirmed');
      const fund=BigInt(rent)+(from==='SOL'?q.raw:0n);
      if(fund>BigInt(Number.MAX_SAFE_INTEGER))throw new Error('SOL数量が大きすぎます。');
      tx.add(SystemProgram.createAccountWithSeed({fromPubkey:owner,basePubkey:owner,newAccountPubkey:wsol,seed,lamports:Number(fund),space:165,programId:TOKEN_PROGRAM_ID}),createInitializeAccountInstruction(wsol,NATIVE_MINT,owner));
      const tokenMint=swapMint(from==='SOL'?to:from), ata=getAssociatedTokenAddressSync(tokenMint,owner);
      let extraRent=0;
      if(from==='SOL'){
        if(!(await connection.getAccountInfo(ata,'confirmed')))extraRent=rent;
        tx.add(createAssociatedTokenAccountIdempotentInstruction(owner,ata,owner,tokenMint));
      }else{
        const a=await getAccount(connection,ata,'confirmed');if(a.amount<q.raw||a.isFrozen||!a.owner.equals(owner)||!a.mint.equals(tokenMint))throw new Error('トークン残高不足または口座が利用できません。');
      }
      const ro=pubkey=>({pubkey,isSigner:false,isWritable:false}),rw=pubkey=>({pubkey,isSigner:false,isWritable:true});
      const data=Buffer.alloc(24);Buffer.from([143,190,90,218,196,30,51,222]).copy(data);data.writeBigUInt64LE(q.raw,8);data.writeBigUInt64LE(quote.min,16);
      tx.add(new TransactionInstruction({programId:q.program,keys:[{pubkey:owner,isSigner:true,isWritable:false},ro(q.authority),ro(q.config),rw(q.pool),rw(from==='SOL'?wsol:ata),rw(from==='SOL'?ata:wsol),rw(q.vaults[q.i]),rw(q.vaults[q.j]),ro(TOKEN_PROGRAM_ID),ro(TOKEN_PROGRAM_ID),ro(q.mints[q.i]),ro(q.mints[q.j]),rw(q.observation)],data}));
      tx.add(createCloseAccountInstruction(wsol,owner,owner));
      const latest=await connection.getLatestBlockhash('confirmed');tx.recentBlockhash=latest.blockhash;
      const networkFee=(await connection.getFeeForMessage(tx.compileMessage(),'confirmed')).value;
      if(networkFee==null||BigInt(await connection.getBalance(owner,'confirmed'))<fund+BigInt(extraRent+networkFee))throw new Error('手数料または一時口座用のテストSOLが不足しています。');
      if(connectedProvider.current!==target)throw new Error('ウォレットが変更されました。');
      const message=tx.serializeMessage();let signed;
      if(target.standard){const feature=target.provider.features['solana:signTransaction'];const account=target.provider.accounts.find(a=>a.address===owner.toBase58()&&a.chains.includes('solana:devnet'));if(!feature||!account||!feature.supportedTransactionVersions.includes('legacy'))throw new Error('DevnetのLEGACY署名に対応していません。');const [output]=await feature.signTransaction({account,chain:'solana:devnet',transaction:new Uint8Array(tx.serialize({requireAllSignatures:false,verifySignatures:false}))});signed=Transaction.from(output.signedTransaction);}
      else{if(target.provider.publicKey?.toString()!==owner.toBase58()||typeof target.provider.signTransaction!=='function')throw new Error('ウォレットを再接続してください。');signed=await target.provider.signTransaction(tx);}
      if(connectedProvider.current!==target||!signed?.signature||!signed.verifySignatures()||!nacl.verify(new Uint8Array(message),new Uint8Array(signed.serializeMessage())))throw new Error('署名または取引内容の検証に失敗しました。送信していません。');
      if(await connection.getBlockHeight('confirmed')>latest.lastValidBlockHeight)throw new Error('署名の有効期限が切れました。再度レートを取得してください。');
      signature=bs58.encode(new Uint8Array(signed.signature));
      store('pending',signature,`${amount} ${from} → ${to}：送信開始・結果未確定`);submitted=true;
      const returned=await connection.sendRawTransaction(signed.serialize(),{skipPreflight:false,preflightCommitment:'confirmed',maxRetries:2});
      if(returned!==signature)throw new Error('取引IDが一致しません。');
      for(let n=0;n<15;n++){
        const s=(await connection.getSignatureStatuses([signature],{searchTransactionHistory:true})).value[0];
        if(s?.err){store('failed',signature,'オンチェーン取引失敗。');return;}
        if(['confirmed','finalized'].includes(s?.confirmationStatus)){store('success',signature,'Devnetで交換が確認されました。');setQuote(null);await onRefresh(owner.toBase58());return;}
        await new Promise(r=>setTimeout(r,1500));
      }
      throw new Error('結果未確定です。');
    }catch(e){setError(submitted?'結果未確定です。再送せず取引IDを確認してください。':(e.message||'交換に失敗しました。'));}
    finally{lock.current=false;setBusy(false);setParentBusy(false);}
  };
  const cls='w-full mt-1 rounded-xl border border-[#F5B8D0] bg-[#FFF5F8] p-3';
  return <form onSubmit={send} className="space-y-3">
    <p className="text-xs font-bold text-amber-800 bg-amber-50 rounded-xl p-3">Devnet専用 / Raydium CPMM直接交換。実資金・Spendingには非対応。</p>
    {!allowed&&<p className="text-xs text-rose-700">Devnetでウォレットを接続してVaultを選択してください。</p>}
    <label className="block text-xs font-bold">支払う通貨<select className={cls} disabled={busy||pending} value={from} onChange={e=>{const a=e.target.value;setFrom(a);if(a!=='SOL')setTo('SOL');else if(to==='SOL')setTo('MKT');}}>{['SOL','MKT','MKW'].map(a=><option key={a}>{a}</option>)}</select></label>
    <input className={cls} aria-label="支払数量" inputMode="decimal" value={amount} onChange={e=>setAmount(e.target.value)} disabled={busy||pending}/>
    <button type="button" className="block mx-auto rounded-full bg-[#F9D5E5] p-3" disabled={busy||pending} onClick={()=>{setFrom(to);setTo(from);setAmount('');}}>↓ 交換方向を反転</button>
    <label className="block text-xs font-bold">受け取る通貨<select className={cls} disabled={busy||pending} value={to} onChange={e=>setTo(e.target.value)}>{(from==='SOL'?['MKT','MKW']:['SOL']).map(a=><option key={a}>{a}</option>)}</select></label>
    <div className="rounded-2xl border border-[#F5B8D0] bg-[#FFF5F8] p-4"><p className="text-xs">受取見積り（オンチェーン残高から計算）</p><p className="text-2xl font-extrabold break-all">{quote?swapFormat(quote.out,swapDecimals(to)):loading?'取得中…':'—'} {to}</p>{quote&&<div className="text-xs space-y-1 mt-2"><p>最低受取: {swapFormat(quote.min,swapDecimals(to))} {to}</p><p>交換手数料: {swapFormat(quote.fee,swapDecimals(from))} {from}（{Number(quote.feeRate)/10000}%）</p><p>スリッページ許容: 0.5% / 別途SOLネットワーク手数料・一時口座資金</p></div>}</div>
    <button type="button" onClick={refresh} disabled={!allowed||busy||loading||pending} className="w-full rounded-full border border-[#F5B8D0] p-2 text-xs font-bold disabled:opacity-50">レート更新</button>
    <button type="submit" disabled={!allowed||busy||loading||pending||!quote||quote.from!==from||quote.to!==to||quote.amount!==amount} className="w-full rounded-full bg-[#EC78A7] text-white font-bold py-3 disabled:opacity-50">{busy?'処理中…':'ウォレットで確認して交換'}</button>
    {error&&<p role="alert" className="text-xs bg-amber-50 text-amber-900 rounded-xl p-3 break-all">{error}</p>}
    {record&&<div className="p-3 rounded-xl bg-slate-50 text-xs break-all" role="status"><b>前回・現在の取引</b><p>{record.time}：{record.description}</p><a className="underline block mt-2" target="_blank" rel="noreferrer" href={`https://explorer.solana.com/tx/${record.signature}?cluster=devnet`}>Solana Explorerで取引を確認</a>{pending&&<button type="button" onClick={check} disabled={busy} className="underline mt-2">取引結果を再確認（再送停止中）</button>}</div>}
  </form>;
}

// Server-backed single-wallet Devnet Spending pilot. No private key in the browser.
const SPENDING_URL_KEY='mkt_spending_server_devnet_v1';
function spendingServerUrl(s){const u=new URL(s);if(u.protocol!=='https:'||!u.hostname.endsWith('-8787.app.github.dev')||u.username||u.password||u.port||u.pathname!=='/'||u.search||u.hash)throw new Error('Codespacesの8787番HTTPS URLを入力してください。');return u.origin;}
async function spendingApi(){
  throw Error('旧Spending APIは停止しました。認証付き新サーバーへの移行準備中です。');
}

function DevnetSpending({kind,network,walletState,connectedProvider,url,setUrl,onStatus,onRefresh,setParentBusy}){
 const [draft,setDraft]=useState(url);const [asset,setAsset]=useState('MKW');const [amount,setAmount]=useState('1');const [status,setStatus]=useState(null);const [busy,setBusy]=useState(false);const [msg,setMsg]=useState('');const lock=useRef(false);const allowed=network==='devnet'&&walletState.connected&&!!walletState.publicKey;const owner=walletState.publicKey;
 const update=async(base=url)=>{const r=await spendingApi(base,'/status',owner);if(r.owner!==owner||r.network!=='devnet')throw Error('サーバーのウォレット・ネットワークが一致しません。');setStatus(r);onStatus(r,base);return r;};
 const run=async(fn)=>{if(lock.current)return;lock.current=true;setBusy(true);setParentBusy(true);setMsg('');try{await fn();}catch(e){setMsg(e.message||'処理に失敗しました。');}finally{lock.current=false;setBusy(false);setParentBusy(false);}};
 const connect=()=>run(async()=>{if(!allowed)throw Error('Devnetウォレットを接続してください。');const base=spendingServerUrl(draft);await update(base);localStorage.setItem(SPENDING_URL_KEY,base);setUrl(base);setMsg('テストサーバーに接続しました。');});
 const send=()=>run(async()=>{if(!allowed||!url||!status)throw Error('サーバーを接続してください。');const target=connectedProvider.current;if(!target)throw Error('ウォレットを再接続してください。');const current=await update();if(current.last?.state==='pending')throw Error('前回の取引が未確定です。再送しないでください。');const from=new PublicKey(kind==='deposit'?owner:current.custody),to=new PublicKey(kind==='deposit'?current.custody:owner),payer=new PublicKey(owner);const decimals=asset==='MKW'?6:9; if(!/^\d{1,12}(\.\d+)?$/.test(amount))throw Error('数量を確認してください。');const [a,b='']=amount.split('.');if(b.length>decimals)throw Error('小数桁数が多すぎます。');const raw=BigInt(a)*10n**BigInt(decimals)+BigInt(b.padEnd(decimals,'0'));if(raw<=0n||raw>(asset==='SOL'?100000000n:1000n*10n**BigInt(decimals)))throw Error('テスト上限: 0.1 SOL / 1000トークン');
 const p=await spendingApi(url,'/prepare',owner,{kind,asset,amount});if(p.custody!==current.custody)throw Error('保管先が変更されました。');const tx=Transaction.from(Buffer.from(p.transaction,'base64'));const expected=new Transaction({feePayer:payer,recentBlockhash:tx.recentBlockhash});if(asset==='SOL'){expected.add(SystemProgram.transfer({fromPubkey:from,toPubkey:to,lamports:Number(raw)}));}else{const mint=new PublicKey(asset==='MKT'?MKT_TOKEN_META.devnetMintAddress:MKW_TOKEN_META.devnetMintAddress),src=getAssociatedTokenAddressSync(mint,from),dst=getAssociatedTokenAddressSync(mint,to);expected.add(createAssociatedTokenAccountIdempotentInstruction(payer,dst,to,mint),createTransferCheckedInstruction(src,mint,dst,from,raw,decimals));}if(['deposit','withdraw'].includes(kind))expected.instructions.unshift(MktAppComputeBudget.setComputeUnitLimit({units:200000}),MktAppComputeBudget.setComputeUnitPrice({microLamports:1000}));const message=expected.serializeMessage();if(!nacl.verify(new Uint8Array(message),new Uint8Array(tx.serializeMessage())))throw Error('サーバー取引の内容が一致しません。');const rpc=new Connection('https://api.devnet.solana.com','confirmed');if(!(await rpc.isBlockhashValid(tx.recentBlockhash,'confirmed')).value)throw Error('Devnetの有効な取引ではありません。');if(connectedProvider.current!==target)throw Error('ウォレットが変更されました。');let signed;if(target.standard){const f=target.provider.features['solana:signTransaction'];const account=target.provider.accounts.find(a=>a.address===owner&&a.chains.includes('solana:devnet'));if(!f||!account||!f.supportedTransactionVersions.includes('legacy'))throw Error('Devnet署名に非対応です。');const [out]=await f.signTransaction({account,chain:'solana:devnet',transaction:new Uint8Array(tx.serialize({requireAllSignatures:false,verifySignatures:false}))});signed=Transaction.from(out.signedTransaction);}else{if(target.provider.publicKey?.toString()!==owner||typeof target.provider.signTransaction!=='function')throw Error('再接続してください。');signed=await target.provider.signTransaction(tx);}const sig=signed.signatures.find(s=>s.publicKey.equals(payer))?.signature;if(connectedProvider.current!==target||!sig||!nacl.verify(new Uint8Array(message),new Uint8Array(signed.serializeMessage()))||!nacl.sign.detached.verify(new Uint8Array(message),new Uint8Array(sig),payer.toBytes()))throw Error('署名または取引内容が一致しません。');setMsg('署名済み。結果確認までは再送しないでください。');try{const r=await spendingApi(url,'/submit',owner,{id:p.id,transaction:signed.serialize({requireAllSignatures:false,verifySignatures:false}).toString('base64')});setStatus(r);onStatus(r,url);setMsg('送信処理を受付。確定状況を更新してください。');}catch(e){setMsg('送信結果が不明です。再送せず状態更新をしてください。'+e.message);setStatus(null);return;}await onRefresh(owner);});
 const field='w-full mt-1 rounded-xl border border-[#F5B8D0] bg-[#FFF5F8] p-3 text-sm';const btn='w-full rounded-full bg-[#EC78A7] text-white font-bold text-sm py-3 disabled:opacity-50';
 return <div className="space-y-3"><p className="p-3 bg-amber-50 rounded-xl text-amber-900 text-xs font-bold">Devnet・1人用テスト。実資金禁止。出金にはサーバー保管鍵とあなたのウォレット署名が必要です。</p>{!allowed&&<p className="text-rose-700 text-xs">Devnetでウォレットを接続してください。</p>}<label className="block text-xs font-bold">Spendingサーバー URL<input className={field} value={draft} disabled={busy} onChange={e=>setDraft(e.target.value)} placeholder="https://...-8787.app.github.dev" autoCapitalize="none"/></label><button className={btn} disabled={busy||!allowed} onClick={connect}>サーバー接続・残高取得</button>{status&&<><div className="p-3 rounded-xl bg-[#FFF5F8] text-xs space-y-1"><b>Spending 確定残高（出金予約分を除く）</b>{Object.entries(status.balances).map(([a,n])=><p key={a}>{a}: {String(n).padStart((a==='MKW'?6:9)+1,'0').slice(0,-(a==='MKW'?6:9))+'.'+String(n).padStart((a==='MKW'?6:9)+1,'0').slice(-(a==='MKW'?6:9))}</p>)}<p className="break-all">テスト保管先: {status.custody}</p></div><p className="text-sm font-bold">{kind==='deposit'?'Vault → Spending（入金）':'Spending → Vault（出金）'}</p><label className="block text-xs">通貨<select className={field} value={asset} onChange={e=>setAsset(e.target.value)} disabled={busy}><option>MKW</option><option>MKT</option><option>SOL</option></select></label><label className="block text-xs">数量<input className={field} value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal" disabled={busy}/></label><p className="text-xs">ネットワーク手数料と必要なトークン口座作成費はVaultのテストSOLから支払います。</p><button className={btn} disabled={!allowed||busy||status.last?.state==='pending'||draft.trim()!==url} onClick={send}>{busy?'処理中…':'ウォレットで確認して'+(kind==='deposit'?'入金':'出金')}</button>{status.last&&<div className="p-3 bg-slate-50 rounded-xl text-xs"><b>直近のサーバー取引: {status.last.state==='finalized'?'確定':status.last.state==='failed'?'失敗':'未確定・再送禁止'}</b><p>{status.last.kind} / {status.last.asset}</p><a className="underline break-all" target="_blank" rel="noreferrer" href={'https://explorer.solana.com/tx/'+status.last.signature+'?cluster=devnet'}>Solana Explorerで確認</a></div>}</>}{url&&<button className="w-full border rounded-full py-3 text-xs" disabled={busy||!allowed} onClick={()=>run(async()=>{await update();await onRefresh(owner);})}>取引状況・残高を更新</button>}{msg&&<p role="status" className="p-3 rounded-xl bg-amber-50 text-xs break-words">{msg}</p>}</div>;
}

export default function App() {
  // Language & Navigation State
  const [lang, setLang] = useState('ja');
  const t = TRANSLATIONS[lang] || TRANSLATIONS.ja;
  const [activeTab, setActiveTab] = useState('home');
  useEffect(()=>{window.scrollTo(0,0);},[activeTab]); // 'home' | 'sneakers' | 'market' | 'ranking' | 'wallet'

  // Network & Solana RPC Configuration
  const [network, setNetwork] = useState('devnet');
  const [rpcHealth, setRpcHealth] = useState({ status: 'checking', slot: null, latencyMs: null });

  // Onboarding & Real Wallet Authentication State (Zero fake initial state)
  const [savedAccount] = useState(()=>{
    try{
      const p=JSON.parse(localStorage.getItem(
        'mkt-local-profile-v1'
      )||'null');
      return {
        nickname:typeof p?.nickname==='string'
          ?p.nickname.slice(0,40):'',
        terms:p?.terms===true
      };
    }catch{
      return {nickname:'',terms:false};
    }
  });
  const [accountCreated, setAccountCreated] =
    useState(!!savedAccount.nickname.trim());
  const [accountNickname, setAccountNickname] =
    useState(savedAccount.nickname);
  const [registeredNickname,setRegisteredNickname] =
    useState(savedAccount.nickname);
  const [termsAccepted, setTermsAccepted] =
    useState(savedAccount.terms);

  useEffect(()=>{
    try{
      localStorage.setItem(
        'mkt-local-profile-v1',
        JSON.stringify({
          nickname:registeredNickname,
          terms:termsAccepted
        })
      );
    }catch{}
  },[registeredNickname,termsAccepted]);
  const [walletState, setWalletState] = useState({
    connected: false,
    providerName: null,
    publicKey: null,
    verifiedSignature: null,
    detectedProviders: [],
  });
  const [walletError, setWalletError] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  // Real On-Chain Vault Balances (Fetched strictly via Solana JSON-RPC)
  const [vaultBalances, setVaultBalances] = useState({
    sol: 0,
    usdc: 0,
    mkt: 0, // Unissued SPL
    mkw: 0, // Unissued SPL
    lastFetched: null,
    fetchError: null,
  });

  // Spending Account State (Starts strictly at 0; persistent via IndexedDB/localStorage backup)
  const [spendingSnapshot,setSpendingSnapshot]=useState(null);


  // User Inventory State (Starts strictly empty: 0 sneakers, 0 boxes, 0 badges, 0 gems)
  const [ownedSneakers, setOwnedSneakers] = useState([]);
  const [myShoePage, setMyShoePage] = useState(0);
  const myShoeIndex = Math.min(
    myShoePage, Math.max(0, ownedSneakers.length - 1)
  );


  // MKT_CORE_NFT_SYNC
  const [coreNftStatus, setCoreNftStatus] = useState('idle');
  const [coreNftError, setCoreNftError] = useState('');
  const [coreNftRetry,setCoreNftRetry]=useState(0);

  useEffect(() => {
    let cancelled = false;

    setOwnedSneakers([]);

    if (!walletState.connected || !walletState.publicKey || network !== 'devnet') {
      setCoreNftStatus('idle');
      return;
    }

    setCoreNftStatus('checking');
    setCoreNftError('');

    async function syncCoreNFT() {
      if (typeof globalThis.global === 'undefined') {
        globalThis.global = globalThis;
      }
      try {
        const { createUmi } = await import('@metaplex-foundation/umi-bundle-defaults');
        const { mplCore, fetchAsset } = await import('@metaplex-foundation/mpl-core');
        const { publicKey } = await import('@metaplex-foundation/umi');

        const umi = createUmi('https://api.devnet.solana.com').use(mplCore());


        const registry = {"GHJ8B4HPV1ngE9RvEVsHcf8Bmq4uJREVvfxd8xMKdugH": {"rarity": "COMMON", "formattedId": "#00001", "image": "https://raw.githubusercontent.com/fukushin0609/mkt-world-nft-assets/main/devnet/wide-skate-fc68-00001/image.webp"}, "AhfcABLLQhn3R72qkMz5Bm8P6iujMNMu3X4yoHpdfyma": {"rarity": "LEGENDARY", "formattedId": "#00002", "image": "https://mkt-world-studio-test.onrender.com/nft-devnet/royal-sakura/image.webp"}};
        const assets = await Promise.all(
          Object.keys(registry).map(id =>
            fetchAsset(umi, publicKey(id))
          )
        );

        if (cancelled) return;

        const shoes = assets.filter(asset =>
          String(asset.owner) === String(walletState.publicKey) &&
          asset.updateAuthority?.type === 'Collection' &&
          String(asset.updateAuthority.address) ===
            '8hymp84YW9uTaBrWFTBdXB4gRSR6jaLNho9LovLJAHCM'
        ).map(asset => ({
          nftId: String(asset.publicKey),
          name: asset.name,
          ...registry[String(asset.publicKey)],
          level: 1,
          type: 'Walker',
          durability: 100
        }));

        setOwnedSneakers(shoes);

        if (!shoes.length) {
          setCoreNftStatus('not-owned');
          return;
        }

        setCoreNftStatus('verified');
      } catch (error) {
        if (!cancelled) {
          setOwnedSneakers([]);
          setCoreNftError(String(error?.message || error));
          setCoreNftStatus('error');
          console.error('NFT sync failed', error);
        }
      }
    }

    syncCoreNFT();

    return () => {
      cancelled = true;
    };
  }, [walletState.connected, walletState.publicKey, network,coreNftRetry]);

  const [equippedSneakerId, setEquippedSneakerId] = useState(null);

  const equipmentStorageKey =
    walletState.connected && walletState.publicKey
      ? `mkt-equipped-v1:${network}:${walletState.publicKey}`
      : null;

  useEffect(() => {
    setEquippedSneakerId(null);

    if (!equipmentStorageKey || network !== 'devnet') return;

    try {
      const saved = localStorage.getItem(equipmentStorageKey);
      if (saved && ownedSneakers.some(
        shoe => shoe.nftId === saved
      )) {
        setEquippedSneakerId(saved);
      }
    } catch {
      console.warn('Equipment restore unavailable');
    }
  }, [equipmentStorageKey, ownedSneakers, network]);

  const saveEquippedSneaker = (id) => {
    if (!equipmentStorageKey) return;
    if (id && !ownedSneakers.some(
      shoe => shoe.nftId === id
    )) return;

    setEquippedSneakerId(id);

    try {
      if (id) {
        localStorage.setItem(equipmentStorageKey, id);
      } else {
        localStorage.removeItem(equipmentStorageKey);
      }
    } catch {
      console.warn('Equipment save unavailable');
    }
  };
  function openShoeEditor(){
    const index=ownedSneakers.findIndex(shoe=>shoe.nftId===equippedSneakerId);
    if(index>=0)setMyShoePage(index);
    setActiveTab('sneakers');
  }
  function switchHomeShoe(delta){
    if(gpsSession.active||profileBusy||repairBusy||coreNftStatus!=='verified'||!equipmentStorageKey||network!=='devnet'||ownedSneakers.length<2)return;
    const index=ownedSneakers.findIndex(shoe=>shoe.nftId===equippedSneakerId);
    if(index<0)return;
    saveEquippedSneaker(ownedSneakers[(index+delta+ownedSneakers.length)%ownedSneakers.length].nftId);
  }
  const [ownedBoxes, setOwnedBoxes] = useState([]);
  const [ownedBadges, setOwnedBadges] = useState([]);
  const [ownedGems, setOwnedGems] = useState([]);

  // Player Progression & Energy State (Strictly 0 when 0 sneakers owned)
  const [gameSession, setGameSession] = useState(null);
  const [repairBusy, setRepairBusy] = useState(false);
  const [repairMessage, setRepairMessage] = useState('');
  const repairBusyRef = useRef(false);

    const [gameConnectionStatus, setGameConnectionStatus] = useState('disconnected');
    const gameSessionRef = useRef(null);

    const publishPremiumConnection =
      usePremiumContext(PremiumGachaConnection);

    useEffect(()=>{
      if(!publishPremiumConnection)return;

      publishPremiumConnection(
        gameSession
          ? {getAuth:()=>gameSessionRef.current}
          : null
      );

      return ()=>{
        publishPremiumConnection(null);
      };
    },[gameSession,publishPremiumConnection]);


    const gameLoginAttempt = useRef(0);
    const walletConnectingRef = useRef(false);
    const autoRestoreAttempt = useRef(false);
    const gameServerUrl = 'https://mkt-world-spending-server.onrender.com';
    const playerProfile=usePlayerProfile(gameSession,()=>gameSessionRef.current,gameServerUrl);

    // MKT_SPENDING_READONLY_V1
    const spendingReady =
      network === 'devnet' &&
      walletState.connected &&
      gameSession?.wallet === walletState.publicKey &&
      gameSession?.expires > Date.now() &&
      spendingSnapshot?.auth === gameSessionRef.current &&
      spendingSnapshot?.wallet === walletState.publicKey;

    // MKT_SPENDING_UI_V3
    const spendingEnabled=Boolean(
      spendingReady &&
      spendingSnapshot?.transfersEnabled===true &&
      network==='devnet'
    );

    const spendingClient=useMemo(()=>{
      if(!spendingEnabled ||
         !walletState.publicKey)return null;

      const owner=walletState.publicKey;
      const custody='EfutNWecaM7Fn94zJnDhiFGpZwuj6AuEZUuFiZsntwZE';
      const auth=gameSessionRef.current;

      try{
        return createSpendingClient({
          owner,custody,
          enabled:true,
          storage:window.localStorage,
          getSession:()=>gameSessionRef.current,

          api:async(path,body,token)=>{
            if(gameSessionRef.current!==auth ||
               auth?.token!==token)
              throw Error('SESSION_CHANGED');

            return gameApi(
              gameServerUrl,path,body,token
            );
          },

          signTransaction:async(tx)=>{
            const target=connectedProvider.current;

            if(!target ||
               gameSessionRef.current!==auth)
              throw Error('SESSION_CHANGED');

            const rpc=new Connection(
              'https://api.devnet.solana.com',
              'confirmed'
            );

            if(!(await rpc.isBlockhashValid(
              tx.recentBlockhash,'confirmed'
            )).value)
              throw Error('INVALID_DEVNET_BLOCKHASH');

            if(connectedProvider.current!==target ||
               gameSessionRef.current!==auth)
              throw Error('SESSION_CHANGED');

            let signed;

            if(target.standard){
              const feature=target.provider.features[
                'solana:signTransaction'
              ];

              const account=target.provider.accounts.find(
                a=>a.address===owner &&
                a.chains.includes('solana:devnet')
              );

              if(!feature||!account||
                 !feature.supportedTransactionVersions.includes('legacy'))
                throw Error('DEVNET_SIGN_UNAVAILABLE');

              const [out]=await feature.signTransaction({
                account,
                chain:'solana:devnet',
                transaction:new Uint8Array(tx.serialize({
                  requireAllSignatures:false,
                  verifySignatures:false
                }))
              });

              signed=Transaction.from(out.signedTransaction);
            }else{
              if(target.provider.publicKey?.toString()!==owner ||
                 typeof target.provider.signTransaction!=='function')
                throw Error('WALLET_CHANGED');

              signed=await target.provider.signTransaction(tx);
            }

            if(connectedProvider.current!==target ||
               gameSessionRef.current!==auth)
              throw Error('SESSION_CHANGED');

            return signed;
          }
        });
      }catch{
        return null;
      }
    },[
      spendingEnabled,
      walletState.publicKey,
      gameSession,
      gameServerUrl
    ]);

    const spendingText = asset => {
      if (!spendingReady || asset === 'USDC') return '—';
      const raw = spendingSnapshot?.balances?.[asset];
      if (typeof raw !== 'string' || !/^\d+$/.test(raw)) return '—';
      const d = asset === 'MKW' ? 6 : 9;
      const n = raw.padStart(d+1,'0');
      return n.slice(0,-d)+'.'+n.slice(-d);
    };

    useEffect(()=>{
      let active=true;
      let busy=false;
      setSpendingSnapshot(null);

      const auth=gameSessionRef.current;
      const wallet=walletState.publicKey;

      if(network!=='devnet' ||
         !walletState.connected ||
         !wallet ||
         gameSession?.wallet!==wallet ||
         auth?.wallet!==wallet ||
         !auth?.token ||
         auth.expires<=Date.now()) return;

      const valid=()=>active &&
        gameSessionRef.current===auth &&
        auth.expires>Date.now();

      const load=async()=>{
        if(!valid()){
          if(active)setSpendingSnapshot(null);
          return;
        }
        if(busy)return;
        busy=true;
        try{
          const r=await gameApi(
            gameServerUrl,
            '/spending/status',
            {},
            auth.token
          );
          if(!valid())return;
          const checked=validateSpendingStatus(r);

          setSpendingSnapshot({
            auth,wallet,...checked
          });
        }catch{
          if(active)setSpendingSnapshot(null);
        }finally{
          busy=false;
        }
      };

      load();
      const timer=setInterval(load,20000);
      return ()=>{
        active=false;
        clearInterval(timer);
      };
    },[network,walletState.connected,
       walletState.publicKey,gameSession,gameServerUrl]);

    // MKT_MARKET_WARMUP_V1731
    useMktMarketEffect(()=>{
      warmStaticMarket(import.meta.env.BASE_URL);
    },[]);

    useMktMarketEffect(()=>{
      if(!gameSession?.wallet)return;

      let active=true;

      const refresh=()=>{
        if(!active)return;

        const auth=gameSessionRef.current;

        if(auth?.wallet!==gameSession.wallet)
          return;

        mktPreloadMarket({
          serverUrl:gameServerUrl,
          wallet:gameSession.wallet,
          getAuth:()=>gameSessionRef.current
        }).catch(()=>{});
      };

      refresh();

      const timer=setInterval(refresh,60000);

      window.addEventListener(
        'mkt:studio-publication',refresh
      );

      return ()=>{
        active=false;
        clearInterval(timer);
        window.removeEventListener(
          'mkt:studio-publication',refresh
        );
      };
    },[gameSession?.wallet,gameSession?.token,gameServerUrl]);



    const [playerStats, setPlayerStats] = useState({
    level: 1,
    exp: 0,
    totalDistanceKm: 0,
    todayDistanceKm: 0,
    todayExp: 0,
    todayMkw: 0,
    streakDays: 0,
    currentEnergy: 0,
    maxEnergy: 0,
    nextEnergyResetLabel: '04:00 / 10:00 / 16:00 / 22:00 JST',
  });

  // Real Browser GPS Session State

const walkUiStartRef = useRef(null);
const [walkUiFinishing, setWalkUiFinishing] = useState(false);
const [walkResult,setWalkResult]=useState(null);
const walkResultBusy=useRef(false);

const [gpsSession, setGpsSession] = useState({
    active: false,
    paused: false,
    permissionState: 'prompt', // 'prompt' | 'granted' | 'denied' | 'unsupported'
    watchId: null,
    lastCoords: null,
    routePoints: [],
    distanceMeters: 0,
    currentSpeedKmh: 0,
    accuracyMeters: null,
    elapsedSeconds: 0,
    earnedMkwEstimate: 0,
    antiCheatFlags: [],
    statusMessage: '',
  });

  // Modals & Drawers
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const openPlayerProfile = () => {
    if (playerProfile.authenticated) setShowProfileModal(true);
    else setShowOnboardingModal(true);
  };
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [showAdminSpecModal, setShowAdminSpecModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [walletActionModal, setWalletActionModal] = useState(null); // 'receive' | 'transfer' | 'swap' | 'buy' | 'deposit' | 'withdraw'
  const [selectedSneakerDetail, setSelectedSneakerDetail] = useState(null);
  const [toastBanner, setToastBanner] = useState(null);

  // Catalog Virtualized Pagination State
  const [catalogPage, setCatalogPage] = useState(1);
  const [catalogRarityFilter, setCatalogRarityFilter] = useState('ALL');
  const [catalogSearchId, setCatalogSearchId] = useState('');

  // Marketplace Filters & Official Genesis Listings (Genesis mints awaiting escrow smart contract)
  const [marketRarity, setMarketRarity] = useState('ALL');
  const [marketType, setMarketType] = useState('ALL');
  const [marketCurrency, setMarketCurrency] = useState('SOL');
  const [marketSort, setMarketSort] = useState('id_asc');
  const [escrowNoticeListing, setEscrowNoticeListing] = useState(null);

  // Wallet Sub-tab ('spending' | 'vault')
  const [walletSubTab, setWalletSubTab] = useState('spending');
  const [transferBusy, setTransferBusy] = useState(false);

  // Notification Log (Real system & security notices only)
  const [notifications] = useState([
    {
      id: 'sys-1',
      title: 'MKT WORLD 開発プレビュー（取引未実装）',
      body: 'ウォレットを接続し、マーケットプレイスでNFTシューズを取得するとGPS計測が有効化されます。',
      time: 'System',
      unread: true,
    },
    {
      id: 'sys-2',
      title: 'セキュリティ保護：秘密鍵非保持ポリシー',
      body: '当アプリはシードフレーズや秘密鍵を一切要求・保存しません。すべての署名はウォレット標準API経由で実行されます。',
      time: 'Security',
      unread: false,
    },
  ]);

  const showToast = useCallback((message, type = 'info') => {
    setToastBanner({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toastBanner) return;
    const timer = setTimeout(() => setToastBanner(null), 4500);
    return () => clearTimeout(timer);
  }, [toastBanner]);

  // --------------------------------------------------------------------------
  // A. DETECT REAL SOLANA WALLETS (MetaMask Solana Snap / Phantom / Wallet Standard)
  // --------------------------------------------------------------------------
  const connectedProvider = useRef(null);
  const providerCleanup = useRef(null);
  const detectSolanaProviders = useCallback(() => {
    const found = [];
    const registry = getWallets();
    for (const wallet of registry.get()) {
      if (wallet.features['standard:connect'] && wallet.features['solana:signMessage'] && wallet.chains.some(c => c.startsWith('solana:'))) {
        found.push({ id: `standard-${wallet.name}`, name: wallet.name, standard: true, provider: wallet });
      }
    }
    const injected = [
      ['phantom', 'Phantom', window.phantom?.solana || (window.solana?.isPhantom ? window.solana : null)],
      ['solflare', 'Solflare', window.solflare],
      ['backpack', 'Backpack', window.backpack?.solana || window.backpack],
      ['metamask', 'MetaMask (Solana)', window.metamask?.solana],
      ['solana', 'Solana injected wallet', window.solana],
    ];
    for (const [id,name,provider] of injected) {
      if (!provider || typeof provider.connect !== 'function' || typeof provider.signMessage !== 'function') continue;
      if (found.some(x => x.provider === provider || x.name.toLowerCase().includes(id) || x.id === id)) continue;
      if (id === 'solana' && injected.slice(0,4).some(x => x[2] === provider)) continue;
      found.push({id,name,provider});
    }
    setWalletState(prev => ({ ...prev, detectedProviders: found }));
    return found;
  }, []);
  useEffect(() => {
    const registry = getWallets();
    const off1 = registry.on('register', detectSolanaProviders);
    const off2 = registry.on('unregister', detectSolanaProviders);
    detectSolanaProviders();
    const timer = setTimeout(detectSolanaProviders, 1000);
    return () => { off1(); off2(); clearTimeout(timer); providerCleanup.current?.(); };
  }, [detectSolanaProviders]);

  // --------------------------------------------------------------------------
  // B. REAL SOLANA JSON-RPC HEALTH & ON-CHAIN BALANCE FETCHER
  // --------------------------------------------------------------------------
  const checkRpcHealth = useCallback(async () => {
    const endpoint = SOLANA_NETWORKS[network].rpc;
    const start = performance.now();
    setRpcHealth((prev) => ({ ...prev, status: 'checking' }));
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getSlot' }),
      });
      const data = await res.json();
      const latencyMs = Math.round(performance.now() - start);
      if (typeof data.result === 'number') {
        setRpcHealth({ status: 'online', slot: data.result, latencyMs });
      } else {
        setRpcHealth({ status: 'degraded', slot: null, latencyMs });
      }
    } catch (err) {
      setRpcHealth({ status: 'offline', slot: null, latencyMs: null });
    }
  }, [network]);

  useEffect(() => {
    checkRpcHealth();
  }, [checkRpcHealth]);

  const balanceRequestId = useRef(0);
  const fetchOnChainBalances = useCallback(
    async (pubkey) => {
      if (!pubkey) return;
      const requestId = ++balanceRequestId.current;
      const netCfg = SOLANA_NETWORKS[network];
      try {
        // 1. Fetch native SOL balance in lamports
        const solRes = await fetch(netCfg.rpc, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'getBalance',
            params: [pubkey],
          }),
        });
        const solJson = await solRes.json();
        if (!solRes.ok || solJson.error || typeof solJson?.result?.value !== 'number') throw new Error('SOL RPC error');
        const lamports = solJson.result.value;
        const solAmount = lamports / 1_000_000_000;

        // 2. Fetch Official Circle USDC SPL Token Account balance
        const usdcRes = await fetch(netCfg.rpc, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            id: 2,
            method: 'getTokenAccountsByOwner',
            params: [
              pubkey,
              { mint: netCfg.usdcMint },
              { encoding: 'jsonParsed' },
            ],
          }),
        });
        const usdcJson = await usdcRes.json();
        let usdcAmount = 0;
        if (!usdcRes.ok || usdcJson.error || !Array.isArray(usdcJson?.result?.value)) throw new Error('USDC RPC error');
        const accounts = usdcJson.result.value;
        for (const acc of accounts) {
          const uiAmt = acc?.account?.data?.parsed?.info?.tokenAmount?.uiAmount;
          if (typeof uiAmt === 'number') usdcAmount += uiAmt;
        }

        const [mktAmount, mkwAmount] = network === 'devnet' ? await Promise.all([
          tokenAmount(netCfg.rpc, pubkey, MKT_TOKEN_META.devnetMintAddress, 9),
          tokenAmount(netCfg.rpc, pubkey, MKW_TOKEN_META.devnetMintAddress, 6),
        ]) : [null, null];
        if (requestId !== balanceRequestId.current) return;
        setVaultBalances({
          sol: solAmount,
          usdc: usdcAmount,
          mkt: mktAmount,
          mkw: mkwAmount,
          lastFetched: new Date().toLocaleTimeString(),
          fetchError: null,
        });
      } catch (err) {
        if (requestId !== balanceRequestId.current) return;
        setVaultBalances((prev) => ({
          ...prev,
          fetchError: 'RPCからの残高取得に失敗しました。ネットワーク設定を確認してください。',
        }));
      }
    },
    [network]
  );

  useEffect(() => {
    if (walletState.connected && walletState.publicKey) {
      fetchOnChainBalances(walletState.publicKey);
    }
  }, [walletState.connected, walletState.publicKey, network, fetchOnChainBalances]);

  // --------------------------------------------------------------------------
  // C. CONNECT SOLANA WALLET & CRYPTOGRAPHIC SIGNATURE AUTHENTICATION
  // --------------------------------------------------------------------------
  useEffect(() => {
        if (!gameSession) return;

        const checkExpiry = () => {
            if (
                !Number.isFinite(gameSession.expires) ||
                Date.now() >= gameSession.expires
            ) {
                gameLoginAttempt.current++;
                forgetGameSession(gameSessionRef.current?.token);
                gameSessionRef.current = null;
                setGameSession(null);
                setGameConnectionStatus('disconnected');
                setPlayerStats(prev => ({
                    ...prev,
                    currentEnergy: 0,
                    maxEnergy: 0
                }));
            }
        };

        checkExpiry();
        const timer = setInterval(checkExpiry, 1000);
        return () => clearInterval(timer);
    }, [gameSession]);

    const clearWallet = () => {
        gameLoginAttempt.current++;

        const previousSession = gameSessionRef.current || readGameSession();
        forgetGameSession();
        gameSessionRef.current = null;

        if (previousSession?.token) {
            gameApi(
                gameServerUrl,
                '/auth/logout',
                {},
                previousSession.token
            ).catch(() => {});
        }

        setGameSession(null);
        setGameConnectionStatus('disconnected');
        setPlayerStats(prev => ({
            ...prev,
            currentEnergy: 0,
            maxEnergy: 0
        }));
    balanceRequestId.current++;
    providerCleanup.current?.();
    providerCleanup.current = null;
    connectedProvider.current = null;
    setWalletState(prev => ({ ...prev, connected: false, providerName: null, publicKey: null, verifiedSignature: null }));
    setVaultBalances({ sol: 0, usdc: 0, mkt: 0, mkw: 0, lastFetched: null, fetchError: null });
  };
  const handleGameLogin = async (target=connectedProvider.current, wallet=walletState.publicKey, resumeOnly=false) => {
        if (!target || !wallet || network !== 'devnet') return null;
        if (serverWalkRef.current || serverWalkStartingRef.current) return null;

        const attempt = ++gameLoginAttempt.current;
        const previous = gameSessionRef.current;

        setGameConnectionStatus('connecting');
        const saved = previous?.wallet===wallet && previous.expires>Date.now() ? previous : readGameSession();
        const cached = saved?.wallet===wallet ? saved : null;
        if (resumeOnly && !cached) {setGameConnectionStatus('disconnected');return null;}
        try {
            let result;
            try { result=await connectGame(gameServerUrl,wallet,target,cached); }
            catch(e) {
                if(!cached || e.status!==401) throw e;
                forgetGameSession(cached.token);
                if(gameSessionRef.current?.token===cached.token){gameSessionRef.current=null;setGameSession(null);setPlayerStats(p=>({...p,currentEnergy:0,maxEnergy:0}));}
                if(resumeOnly || attempt!==gameLoginAttempt.current || connectedProvider.current!==target) throw e;
                result=await connectGame(gameServerUrl,wallet,target);
            }

            if (attempt !== gameLoginAttempt.current ||
                connectedProvider.current !== target) {
                if(result.proof) await gameApi(gameServerUrl,'/auth/logout',{},result.session.token).catch(()=>{});
                return null;
            }

            gameSessionRef.current = {
                ...result.session,
                url: gameServerUrl,
                wallet
            };

            saveGameSession(wallet,result.session);
            setGameSession({wallet,expires:result.session.expires});
            if(result.proof)setWalletState(prev=>prev.publicKey===wallet?{...prev,verifiedSignature:result.proof}:prev);

            setPlayerStats(prev => ({
                ...prev,
                shoeProfiles: result.state.shoes,
                currentEnergy: result.state.currentEnergy,
                sneakerCount: result.state.sneakerCount,
                maxEnergy: result.state.maxEnergy,
        totalDistanceKm: result.state.totalMeters / 1000,
        streakDays: result.state.streakDays,
        todayDistanceKm: result.state.todayMeters / 1000,
        level: result.state.level,
        serverShoeDurability:
          result.state.shoes.length === 1
            ? result.state.shoes[0].durability
            : null,
        mkwBalance: result.state.mkwBalance,
        fever: result.state.fever ?? null,
        todayMkw: result.state.todayMKW,
        dailyLimitMKW: result.state.dailyLimitMKW,
        testRewardsEnabled: result.state.testRewardsEnabled,

        exp: result.state.exp
            }));

            setGameConnectionStatus('connected');
            if(!resumeOnly) showToast('ゲームサーバー認証成功', 'success');
            return result;

        } catch (error) {
            if (attempt === gameLoginAttempt.current) {
                setGameConnectionStatus('error');
                if(!resumeOnly) showToast('ゲーム認証失敗: ' + (error?.message || 'Unknown error'), 'error');
            }
            return null;
        }
    };

    const handleConnectSolanaWallet = async (selectedProviderObj, silent=false) => {
    if(walletConnectingRef.current)return;
    walletConnectingRef.current=true;
    setWalletError(null);
    setIsConnecting(true);
    if(!silent)clearWallet();
    try {
      const target = selectedProviderObj || detectSolanaProviders()[0];
      if (!target) throw new Error('Solana対応ウォレットが検出されません。対応ウォレット内ブラウザまたはPC拡張機能で開いてください。');
      const provider = target.provider;
      const chain = network === 'devnet' ? 'solana:devnet' : 'solana:mainnet';
      let account, pubkey;
      if (target.standard) {
        const result = silent ? {accounts:provider.accounts||[]} : await provider.features['standard:connect'].connect();
        account = result.accounts.find(a => a.chains.includes(chain)) || result.accounts.find(a => a.chains.some(c => c.startsWith('solana:')));
        pubkey = account?.address;
      } else {
        const result = await provider.connect(silent?{onlyIfTrusted:true}:undefined);
        pubkey = result?.publicKey?.toString() || provider.publicKey?.toString();
      }
      if (!pubkey || bs58.decode(pubkey).length !== 32) throw new Error('有効なSolana公開鍵を取得できませんでした。');
      if(silent && readGameSession()?.wallet!==pubkey)throw Error('Saved wallet differs');
      let sig;
      if(network!=='devnet') {
      const nonce = crypto.randomUUID();
      const encodedMsg = new TextEncoder().encode(`MKT WORLD wallet ownership check\nOrigin: ${location.origin}\nWallet: ${pubkey}\nNetwork: ${network}\nNonce: ${nonce}\nNo transaction or payment authorized.`);
      if (target.standard) {
        const [output] = await provider.features['solana:signMessage'].signMessage({ account, message: encodedMsg });
        sig = output?.signature;
        if (output?.signedMessage && !nacl.verify(output.signedMessage, encodedMsg)) throw new Error('署名対象メッセージが一致しません。');
      } else {
        const output = await provider.signMessage(encodedMsg, 'utf8');
        sig = output?.signature || output;
      }
      if (!sig || !nacl.sign.detached.verify(encodedMsg, new Uint8Array(sig), bs58.decode(pubkey))) throw new Error('署名の検証に失敗しました。');
      }
      connectedProvider.current = target;
      if (target.standard && provider.features['standard:events']) {
        providerCleanup.current = provider.features['standard:events'].on('change', change => {
          if (change.accounts && !change.accounts.some(a => a.address === pubkey)) clearWallet();
        });
      } else if (typeof provider.on === 'function') {
        const changed = () => clearWallet();
        provider.on('accountChanged', changed); provider.on('disconnect', changed);
        providerCleanup.current = () => { provider.removeListener?.('accountChanged', changed); provider.removeListener?.('disconnect', changed); };
      }
      if(network==='devnet') {
        const result=await handleGameLogin(target,pubkey,silent);
        if(!result || connectedProvider.current!==target)throw Error('ゲーム認証が完了しませんでした。');
        setWalletState(prev=>({...prev,connected:true,providerName:target.name,publicKey:pubkey,verifiedSignature:result.proof||null}));
      } else {
        setWalletState(prev=>({...prev,connected:true,providerName:target.name,publicKey:pubkey,verifiedSignature:bs58.encode(new Uint8Array(sig))}));
        showToast('ウォレット署名を端末内で検証しました', 'success');
      }
    } catch (err) {
      if(silent){providerCleanup.current?.();providerCleanup.current=null;connectedProvider.current=null;setGameConnectionStatus('disconnected');}
      else {clearWallet();setWalletError(err?.message || 'ウォレット接続または署名に失敗しました。');}
    } finally { walletConnectingRef.current=false;setIsConnecting(false); }
  };
  useEffect(()=>{
    if(network!=='devnet'||walletState.connected||autoRestoreAttempt.current||walletConnectingRef.current)return;
    const saved=readGameSession();if(!saved)return;
    const phantom=window.phantom?.solana||(window.solana?.isPhantom?window.solana:null);
    const target=phantom&&typeof phantom.connect==='function'?{id:'phantom',name:'Phantom',provider:phantom}:walletState.detectedProviders.find(t=>t.standard&&t.provider.accounts?.some(a=>a.address===saved.wallet));
    if(!target)return;
    autoRestoreAttempt.current=true;
    void handleConnectSolanaWallet(target,true);
  },[network,walletState.connected,walletState.detectedProviders]);
  const verifyAssetWallet=async()=>{
    const target=connectedProvider.current,wallet=walletState.publicKey;
    if(!target||!wallet)return;
    try{
      const proof=await signGameMessage(target,wallet,new TextEncoder().encode(`MKT WORLD asset wallet ownership check\nWallet: ${wallet}\nNonce: ${crypto.randomUUID()}\nNo transaction authorized.`));
      if(connectedProvider.current===target)setWalletState(prev=>prev.publicKey===wallet?{...prev,verifiedSignature:proof}:prev);
    }catch(e){showToast('資産操作の認証に失敗しました','error');}
  };
  const handleDisconnectWallet = async () => {
    const target = connectedProvider.current;
    clearWallet();
    try {
      if (target?.standard) await target.provider.features['standard:disconnect']?.disconnect();
      else await target?.provider?.disconnect?.();
    } catch (_) {}
    showToast('ウォレットの接続を解除しました。');
  };

  // --------------------------------------------------------------------------
  // D. REAL GPS WALKING SESSION (navigator.geolocation.watchPosition)
  // --------------------------------------------------------------------------
  const equippedSneaker = useMemo(
    () => { const s=ownedSneakers.find(s=>s.nftId===equippedSneakerId); return s ? {...s,...(playerStats.shoeProfiles||[]).find(p=>p.assetId===s.nftId)} : null; },
    [ownedSneakers, equippedSneakerId,playerStats.shoeProfiles]
  );
  const testShoeDesigns=useTestShoeDesigns({network,wallet:walletState.connected?walletState.publicKey:null,session:gameSession,authRef:gameSessionRef,serverUrl:gameServerUrl,shoes:ownedSneakers,walking:gpsSession.active});
  const equippedDisplay=testShoeDesigns.design(equippedSneaker);

  // Elapsed timer while GPS session is active and not paused
  useEffect(() => {
    if (!gpsSession.active || gpsSession.paused) return;
    const interval = setInterval(() => {
      setGpsSession((prev) => ({ ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }));
    }, 1000);
    return () => clearInterval(interval);
  }, [gpsSession.active, gpsSession.paused]);

  const serverWalkRef = useRef(null);
  const serverWalkPausedRef = useRef(false);
  const serverWalkStartingRef = useRef(false);

  const restartRecoveryRef = useRef(false);

  const checkInterruptedWalk = async () => {
    const auth = gameSessionRef.current;

    if (
      !auth?.wallet ||
      serverWalkRef.current ||
      serverWalkStartingRef.current ||
      restartRecoveryRef.current
    ) return false;

    restartRecoveryRef.current = true;

    try {
      const saved = readWalkCheckpoint(auth.wallet);

      if (!saved) return true;

      const state = await restoreWalkCheckpoint(auth);

      if (
        gameSessionRef.current !== auth ||
        serverWalkRef.current ||
        !state
      ) return false;

      if (state.status === 'missing') {
        if (state.sessionId !== saved.sessionId)
          return false;

        const cleared = clearWalkCheckpoint(
          auth.wallet,saved.sessionId
        );

        if (!cleared) return false;

        showToast(
          '古い歩行情報を整理しました。再度STARTを押してください。'
        );

        return false;
      }

      if (state.status === 'active') {
        showToast(
          '前回の歩行記録を確認しました。セッション終了後に再度お試しください。'
        );
        return false;
      }

      const summary = restoredWalkSummary(
        auth.wallet,state
      );

      const cleared = clearWalkCheckpoint(
        auth.wallet,state.sessionId
      );

      if (!cleared) return false;

      setWalkResult(summary);

      showToast('前回の歩行記録を復元しました。');

      return false;

    } catch(error) {
      showToast(
        '前回の記録を確認できません。通信状態を確認してください。',
        'error'
      );
      return false;

    } finally {
      restartRecoveryRef.current = false;
    }
  };

  useEffect(() => {
    if (!gameSession || network !== 'devnet') return;
    if (gameSessionRef.current?.wallet !== gameSession.wallet)
      return;

    void checkInterruptedWalk();
  },[gameSession,network]);


  const [profileBusy,setProfileBusy]=useState(false);
  const [syncStatus,setSyncStatus]=useState('idle');
  const syncNowRef=useRef(null);
  const syncRevision=useRef(0);
  const syncInFlight=useRef(false);
  const profileBusyRef=useRef(false);

  useEffect(()=>{
    if (!gameSession || !walletState.connected || network !== 'devnet') return;
    let disposed=false;
    const sync=async()=>{
      const auth=gameSessionRef.current;
      if(disposed || document.hidden || !auth?.token || syncInFlight.current ||
         serverWalkRef.current || serverWalkStartingRef.current || repairBusyRef.current || profileBusyRef.current) return;
      const revision=syncRevision.current;
      const attempt=gameLoginAttempt.current;
      const valid=()=>!disposed && gameSessionRef.current===auth && revision===syncRevision.current && attempt===gameLoginAttempt.current && !serverWalkRef.current && !serverWalkStartingRef.current && !repairBusyRef.current && !profileBusyRef.current;
      syncInFlight.current=true;
      setSyncStatus('syncing');
      try {
        const state=await gameApi(auth.url,'/game/state',{},auth.token);
        if(!valid())return;
        setPlayerStats(prev=>({...prev,
          shoeProfiles:state.shoes,
          currentEnergy:state.currentEnergy,maxEnergy:state.maxEnergy,sneakerCount:state.sneakerCount,
          totalDistanceKm:state.totalMeters/1000,todayDistanceKm:state.todayMeters/1000,
          streakDays:state.streakDays,level:state.level,exp:state.exp,
          serverShoeDurability:state.shoes.length===1?state.shoes[0].durability:null,
          fever:state.fever ?? null,mkwBalance:state.mkwBalance,todayMkw:state.todayMKW,dailyLimitMKW:state.dailyLimitMKW,
          testRewardsEnabled:state.testRewardsEnabled
        }));
        setSyncStatus('ok');
      }catch(e){
        if(valid())setSyncStatus(e.status===401?'auth':'error');
      }finally{syncInFlight.current=false;}
    };
    syncNowRef.current=sync;
    void sync();
    const timer=setInterval(sync,30000);
    window.addEventListener('focus',sync);
    window.addEventListener('online',sync);
    document.addEventListener('visibilitychange',sync);
    return()=>{disposed=true;syncNowRef.current=null;clearInterval(timer);window.removeEventListener('focus',sync);window.removeEventListener('online',sync);document.removeEventListener('visibilitychange',sync);};
  },[gameSession,walletState.connected,network,activeTab,repairBusy,profileBusy,gpsSession.active]);

  const changeShoeProfile=async (shoeAssetId,action,attribute)=>{
    const auth=gameSessionRef.current;
    if(!auth||profileBusy||serverWalkRef.current)return;
    syncRevision.current++;
    profileBusyRef.current=true;
    setProfileBusy(true);
    try {
      await gameApi(auth.url,'/shoe/profile',{shoeAssetId,action,attribute,points:1},auth.token);
      const state=await gameApi(auth.url,'/game/state',{},auth.token);
      if(gameSessionRef.current!==auth)return;
      setPlayerStats(prev=>({...prev,shoeProfiles:state.shoes,mkwBalance:state.mkwBalance,currentEnergy:state.currentEnergy,maxEnergy:state.maxEnergy}));
    }catch(e){showToast('育成処理を完了できませんでした','error');}
    finally{profileBusyRef.current=false;setProfileBusy(false);}
  };
  const handleShoeRepair = async () => {
    if (repairBusyRef.current) return;

    if (
      serverWalkRef.current ||
      serverWalkStartingRef.current
    ) {
      setRepairMessage('歩行終了後に修理してください');
      return;
    }

    const auth = gameSessionRef.current;

    if (!auth?.token) {
      setRepairMessage('ゲーム認証が必要です');
      return;
    }

    const hp = playerStats.serverShoeDurability;

    if (!Number.isInteger(hp) || hp >= 100 || hp < 0) {
      return;
    }

    const cost = (100 - hp) * 0.5;

    if (
      !Number.isFinite(playerStats.mkwBalance) ||
      playerStats.mkwBalance < cost
    ) {
      setRepairMessage('MKW残高が不足しています');
      return;
    }

    if (!window.confirm(
      cost.toFixed(2) + ' MKWで修理しますか？'
    )) return;

    syncRevision.current++;
    repairBusyRef.current = true;
    setRepairBusy(true);
    setRepairMessage('');

    try {
      const repaired = await repairServerShoe(auth, equippedSneaker?.nftId);

      if (
        gameSessionRef.current?.token !== auth.token
      ) return;

      setPlayerStats(prev => ({
        ...prev,
        serverShoeDurability: repaired.durability,
        mkwBalance: repaired.balanceMKW
      }));

      setRepairMessage('修理が完了しました！');

    } catch (error) {
      setRepairMessage(
        '修理エラー: ' + (
          error instanceof Error
            ? error.message
            : 'UNKNOWN_ERROR'
        )
      );
    } finally {
      repairBusyRef.current = false;
      setRepairBusy(false);
    }
  };

const startRealGpsWalk = async () => {
    if (repairBusyRef.current) return;

    if (!(await checkInterruptedWalk())) return;

    // Strict Gate 1: Must own & equip a verified NFT sneaker
    if (!equippedSneaker) {
      showToast('マーケットでシューズを購入して装備するまで開始できません。', 'error');
      return;
    }
    // Strict Gate 2: Must have Energy > 0
    if (playerStats.currentEnergy <= 0) {
      showToast('エナジーが不足しています（日本時間 4:00 / 10:00 / 16:00 / 22:00 に25%ずつ回復）。', 'error');
      return;
    }
    // Strict Gate 3: Real Browser Geolocation API check
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGpsSession((prev) => ({
        ...prev,
        permissionState: 'unsupported',
        statusMessage: 'この端末またはブラウザはGPS位置情報APIに対応していません。報酬は発生しません。',
      }));
      showToast('GPSセンサーが利用できない環境のため計測を開始できません。', 'error');
      return;
    }

    if (serverWalkStartingRef.current || serverWalkRef.current) return;

    const auth = gameSessionRef.current;

    if (!auth || !auth.token) {
      showToast('ゲームサーバー認証が必要です。', 'error');
      return;
    }

    syncRevision.current++;
    serverWalkStartingRef.current = true;

    try {
      const walk = await startServerWalk(auth, equippedSneaker?.nftId);

      walkUiStartRef.current = {
        sessionId: walk.sessionId,
        balance: Number.isFinite(walk.mkwBalance)
          ? walk.mkwBalance
          : playerStats.mkwBalance
      };

      serverWalkPausedRef.current = false;

      if (!walk.sessionId) {
        throw new Error('INVALID_WALK_SESSION');
      }

      serverWalkRef.current = {
        sessionId: walk.sessionId,
        auth,
        sequence: 0,
        confirmedMeters: 0,
        sending: false
      };

      try {
        saveWalkCheckpoint(
          auth.wallet,walk.sessionId
        );
      } catch {
        showToast(
          '端末への歩行復元情報の保存ができません。',
          'error'
        );
      }


      setPlayerStats(prev => ({
        ...prev,
        currentEnergy: walk.currentEnergy,
        maxEnergy: walk.maxEnergy
      }));

    } catch (error) {
      showToast('歩行開始失敗: ' + error.message, 'error');
      return;
    } finally {
      serverWalkStartingRef.current = false;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy, speed } = position.coords;
        const timestamp = position.timestamp;
        setGpsSession(prev=>({...prev, signalAt:timestamp, signalAccuracy:accuracy}));

        const walk = serverWalkRef.current;

        if (walk?.recovering) {
          if (!walk.stopping) {
            recoverWalk(walk)
              .then(state => {
                if (!state ||
                    walk.stopping ||
                    serverWalkRef.current !== walk)
                  return;

                const recoveredPaused =
                  resolveRecoveryPause(walk,state);

                serverWalkPausedRef.current =
                  recoveredPaused;

                setPlayerStats(prev => ({
                  ...prev,
                  currentEnergy:state.currentEnergy,
                  maxEnergy:state.maxEnergy
                }));

                setGpsSession(prev => ({
                  ...prev,
                  paused:recoveredPaused,
                  recoveryNotice:
                    state.canResume
                      ? 'synced'
                      : 'stopped',
                  confirmedMeters:
                    state.confirmedMeters,
                  lastCoords:null,
                  currentSpeedKmh:0,
                  statusMessage:state.canResume
                    ? recoveredPaused
                      ? '通信復帰・一時停止中'
                      : '通信が復帰しました'
                    : '再開できません。歩行を終了してください'
                }));


              })
              .catch(() => {
                if (walk.stopping ||
                    serverWalkRef.current !== walk)
                  return;

                setGpsSession(prev => ({
                  ...prev,
                  paused:true,
                  statusMessage:walk.recovering
                    ? '通信の回復を待っています…'
                    : '自動復帰できません。歩行を終了してください'
                }));
              });
          }

          return;
        }

        if (walk &&
            !serverWalkPausedRef.current &&
            !walk.stopping &&
            !walk.failed) {

          syncWalkPosition(walk, position)
            .then(result => {
              if (!result ||
                  serverWalkRef.current !== walk) return;

              if (Number.isFinite(result.addedMeters) && result.addedMeters >= 0) {
                walk.confirmedMeters = resolveConfirmedMeters(
                  walk.confirmedMeters || 0,
                  result
                );
                const confirmedMeters = walk.confirmedMeters;
                setGpsSession(prev => serverWalkRef.current === walk
                  ? {...prev, confirmedMeters} : prev);
              }

              setPlayerStats(prev => ({
                ...prev,
                shoeProfiles: result.shoeProfile ? (prev.shoeProfiles||[]).map(s=>s.assetId===result.shoeAssetId?{...s,...result.shoeProfile,durability:result.durability}:s) : prev.shoeProfiles,
                currentEnergy: result.currentEnergy,
                maxEnergy: result.maxEnergy,
                level: result.level,
        totalDistanceKm: result.totalMeters / 1000,
        fever: result.fever ?? prev.fever,
        todayMkw:
          Number.isFinite(result.todayMKW) &&
          result.todayMKW >= 0
            ? result.todayMKW
            : prev.todayMkw,
        dailyLimitMKW:
          Number.isFinite(result.dailyLimitMKW) &&
          result.dailyLimitMKW >= 0
            ? result.dailyLimitMKW
            : prev.dailyLimitMKW,
        mkwBalance:
          Number.isFinite(result.mkwBalance) &&
          result.mkwBalance >= 0
            ? result.mkwBalance
            : prev.mkwBalance,
        serverShoeDurability:
          Number.isInteger(result.durability) &&
          result.durability >= 0 &&
          result.durability <= 100
            ? result.durability
            : prev.serverShoeDurability,
        exp: Number.isSafeInteger(result.exp)
          && result.exp >= 0
          ? result.exp : prev.exp,
        streakDays: Number.isSafeInteger(result.streakDays)
          && result.streakDays >= 0
          ? result.streakDays
          : prev.streakDays,
        todayDistanceKm: Number.isFinite(result.todayMeters)
          ? result.todayMeters / 1000
          : prev.todayDistanceKm
              }));

              if (result.currentEnergy <= 0) {
                serverWalkPausedRef.current = true;
                setGpsSession(prev => ({
                  ...prev,
                  paused: true
                }));
                showToast('エナジーを使い切りました。');
              }
            })
            .catch(error => {
              if (serverWalkRef.current !== walk ||
                  walk.stopping) return;

              serverWalkPausedRef.current = true;

              walk.userPaused =
                walk.userPaused ?? false;

              walk.failed = true;
              walk.recovering =
                isRetryableWalkError(error);

              walk.resetBaseline = true;
              walk.nextRecoveryAt = Date.now() + 5000;

              setGpsSession(prev => ({
                ...prev,
                paused:true,
                lastCoords:null,
                currentSpeedKmh:0,
                recoveryNotice:walk.recovering
                  ? 'offline'
                  : 'stopped',
                statusMessage:walk.recovering
                  ? '通信の回復を待っています…'
                  : 'GPS通信エラー。歩行を終了してください'
              }));

              if (!walk.recovering) {
                showToast(
                  'GPS通信エラー',
                  'error'
                );
              }
            });
        }


        setGpsSession((prev) => {
          if (prev.paused) return prev;
          const flags = [...prev.antiCheatFlags];

          // Filter poor GPS accuracy (> 30m)
          if (accuracy > 30) {
            return {
              ...prev,
              permissionState: 'granted',
              accuracyMeters: Math.round(accuracy),
              statusMessage: `GPS精度待機中 (誤差 ${Math.round(accuracy)}m > 30m) - 屋外の開けた場所へ移動してください`,
            };
          }

          let addedMeters = 0;
          let calcSpeedKmh =
  Number.isFinite(speed) && speed >= 0.35
    ? speed * 3.6
    : 0;

          if (prev.lastCoords) {
            const dtSeconds = Math.max(0.5, (timestamp - prev.lastCoords.timestamp) / 1000);
            const dist = calculateHaversineMeters(
              prev.lastCoords.latitude,
              prev.lastCoords.longitude,
              latitude,
              longitude
            );
            const derivedKmh = (dist / dtSeconds) * 3.6;
            if (!Number.isFinite(speed) || speed < 0) {
              calcSpeedKmh =
  Number.isFinite(speed) && speed >= 0
    ? (speed < 0.35 ? 0 : speed * 3.6)
    : (
        dist <= Math.max(3, accuracy * 0.5)
          ? 0
          : derivedKmh
      );
            }

            // Anti-Cheat: Detect vehicle / teleportation jump (> 25 km/h)
            if (derivedKmh > 25) {
              if (!flags.includes('VEHICLE_OR_JUMP_DETECTED')) {
                flags.push('VEHICLE_OR_JUMP_DETECTED');
              }
              return {
                ...prev,
                permissionState: 'granted',
                accuracyMeters: Math.round(accuracy),
                currentSpeedKmh: 0,
                antiCheatFlags: flags,
                statusMessage: '異常速度（車両移動・位置ジャンプ）を検知したため該当区間の計測を除外しました',
              };
            }

            // Filter stationary GPS jitter (< 1.5m)
            if (dist >= 1.5) {
              addedMeters = dist;
            }
          }

          const newDistMeters = prev.distanceMeters + addedMeters;
          return {
            ...prev,
            permissionState: 'granted',
            lastCoords: { latitude, longitude, timestamp },
            routePoints: [...prev.routePoints.slice(-120), { lat: latitude, lng: longitude }],
            distanceMeters: newDistMeters,
            currentSpeedKmh: smoothDisplaySpeed(
                  prev.currentSpeedKmh,
                  calcSpeedKmh
                ),
            accuracyMeters: Math.round(accuracy),
            antiCheatFlags: flags,
            statusMessage: 'GPS正常計測中（サーバー検証待機モード）',
          };
        });
      },
      (err) => {
        // MKT_GPS_RECOVERY_BEGIN
        if (err.code === 2 || err.code === 3) {
          const walk = serverWalkRef.current;

          if (walk && !walk.stopping) {
            walk.resetBaseline = true;

            setGpsSession(prev => {
              if (!prev.active) return prev;

              return {
                ...prev,
                lastCoords: null,
                currentSpeedKmh: 0,
                signalAt: null,
                signalAccuracy: null,
                statusMessage:
                  'GPS信号の回復を待っています…'
              };
            });
          }

          return;
        }
        // MKT_GPS_RECOVERY_END

        navigator.geolocation.clearWatch(watchId);
        serverWalkPausedRef.current = true;

        const walk = serverWalkRef.current;

        if (walk && !walk.stopping) {
          walk.stopping = true;

          finishServerWalk(walk.auth, walk.sessionId)
            .then(() => {
              if (serverWalkRef.current === walk) {
                serverWalkRef.current = null;
              }
            })
            .catch(() => {
              walk.stopping = false;
              walk.failed = true;
              showToast('歩行終了の通信に失敗しました。', 'error');
            });
        }

        setGpsSession((prev) => ({
          ...prev,
          active: false,
          permissionState: 'denied',
          statusMessage: `GPS位置情報の取得が拒否されたか利用できません (${err.message})。設定から位置情報を許可してください。`,
        }));
        showToast('GPS位置情報の許可が必要です。', 'error');
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 10000,
      }
    );

    setGpsSession({
      active: true,
      paused: false,
      permissionState: 'granted',
      watchId,
      confirmedMeters: 0,
      lastCoords: null,
      routePoints: [],
      distanceMeters: 0,
      currentSpeedKmh: 0,
      accuracyMeters: null,
      elapsedSeconds: 0,
      earnedMkwEstimate: 0,
      antiCheatFlags: [],
      statusMessage: 'GPS衛星信号を受信しています...',
    });
  };

  const stopRealGpsWalk = async (uiSteps=null) => {
    const walk = serverWalkRef.current;

    if (walk?.stopping) return;

    if (walk) walk.stopping = true;

    serverWalkPausedRef.current = true;

    if (walk) {
      try {
        for (let i = 0; walk.sending && i < 220; i++) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }

        if (walk.sending) {
          throw new Error('GPS_SYNC_TIMEOUT');
        }

        const result = await finishServerWalk(
          walk.auth, walk.sessionId
        );

        setPlayerStats(prev => ({
          ...prev,
          currentEnergy: result.currentEnergy,
          maxEnergy: result.maxEnergy,
          level: result.level,
        totalDistanceKm: result.totalMeters / 1000,
        fever: result.fever ?? prev.fever,
        todayMkw:
          Number.isFinite(result.todayMKW) &&
          result.todayMKW >= 0
            ? result.todayMKW
            : prev.todayMkw,
        dailyLimitMKW:
          Number.isFinite(result.dailyLimitMKW) &&
          result.dailyLimitMKW >= 0
            ? result.dailyLimitMKW
            : prev.dailyLimitMKW,
        mkwBalance:
          Number.isFinite(result.mkwBalance) &&
          result.mkwBalance >= 0
            ? result.mkwBalance
            : prev.mkwBalance,
        serverShoeDurability:
          Number.isInteger(result.durability) &&
          result.durability >= 0 &&
          result.durability <= 100
            ? result.durability
            : prev.serverShoeDurability,
        exp: Number.isSafeInteger(result.exp)
          && result.exp >= 0
          ? result.exp : prev.exp,
        streakDays: Number.isSafeInteger(result.streakDays)
          && result.streakDays >= 0
          ? result.streakDays
          : prev.streakDays,
        todayDistanceKm: Number.isFinite(result.todayMeters)
          ? result.todayMeters / 1000
          : prev.todayDistanceKm
        }));

        const start=walkUiStartRef.current;
        const valid=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
        const meters=valid(result.distanceMeters)?result.distanceMeters:null;
        const seconds=valid(result.validSeconds)?result.validSeconds:null;
        const summary={id:walk.sessionId,at:Date.now(),owner:walk.auth.wallet||null,
          reward:valid(result.mkwBalance)&&valid(start?.balance)?Math.max(0,Math.round((result.mkwBalance-start.balance)*100)/100):null,
          km:meters===null?null:meters/1000,elapsed:gpsSession.elapsedSeconds,
          speed:meters!==null&&seconds>0?meters/seconds*3.6:null,
          energy:valid(result.consumedEnergy)?result.consumedEnergy:null,
          steps:valid(uiSteps)?uiSteps:null,
          route:gpsSession.routePoints||[]};
        setWalkResult(summary);

        try {
          clearWalkCheckpoint(
            walk.auth.wallet,walk.sessionId
          );
        } catch {}

        serverWalkRef.current = null;

      } catch (error) {
        walk.stopping = false;
        showToast('歩行終了失敗: ' + error.message, 'error');
        return;
      }
    }

    serverWalkPausedRef.current = false;

    if (gpsSession.watchId !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(gpsSession.watchId);
    }
    setGpsSession((prev) => ({
      ...prev,
      active: false,
      paused: false,
      watchId: null,
      statusMessage: '計測セッション終了（報酬確定にはバックエンド署名検証が必要です）',
    }));
    showToast('GPS計測を終了しました。');
  };

  // --------------------------------------------------------------------------
  // E. 100,000 DESIGN CATALOG PAGINATED VIEW (MEMORY-SAFE VIRTUALIZATION)
  // --------------------------------------------------------------------------
  const CATALOG_PAGE_SIZE = 12;
  const catalogRange = useMemo(() => {
    if (catalogRarityFilter === 'COMMON') return { start: 1, end: 40000 };
    if (catalogRarityFilter === 'UNCOMMON') return { start: 40001, end: 70000 };
    if (catalogRarityFilter === 'RARE') return { start: 70001, end: 90000 };
    if (catalogRarityFilter === 'SUPER RARE') return { start: 90001, end: 99000 };
    if (catalogRarityFilter === 'LEGENDARY') return { start: 99001, end: 100000 };
    return { start: 1, end: 100000 };
  }, [catalogRarityFilter]);

  const totalCatalogItems = catalogRange.end - catalogRange.start + 1;
  const totalCatalogPages = Math.ceil(totalCatalogItems / CATALOG_PAGE_SIZE);

  const visibleCatalogSpecs = useMemo(() => {
    if (catalogSearchId.trim() !== '') {
      const parsed = parseInt(catalogSearchId.replace(/[^0-9]/g, ''), 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= 100000) {
        return [generateSneakerSpec(parsed)];
      }
      return [];
    }
    const list = [];
    const offsetStart = catalogRange.start + (catalogPage - 1) * CATALOG_PAGE_SIZE;
    const offsetEnd = Math.min(catalogRange.end, offsetStart + CATALOG_PAGE_SIZE - 1);
    for (let i = offsetStart; i <= offsetEnd; i++) {
      list.push(generateSneakerSpec(i));
    }
    return list;
  }, [catalogRange, catalogPage, catalogSearchId]);

  // --------------------------------------------------------------------------
  // F. GENESIS MARKETPLACE CATALOG PREVIEW (OFFICIAL TREASURY DESIGNS)
  // --------------------------------------------------------------------------
  const [mktExhibitionHour, setMktExhibitionHour] = useState(() => rotationBucket());
  useEffect(() => {
    const update = () => setMktExhibitionHour(rotationBucket());
    const timer = setInterval(update, 1000);
    document.addEventListener('visibilitychange', update);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', update); };
  }, []);
  const genesisShowcaseListings = useMemo(() => {
    const legacyIds = [12, 1480, 41250, 55890, 72410, 84320, 91500, 96420, 99108, 99888];
    const sampleIds = uniqueExhibitionIds(exhibitionIds(mktExhibitionHour));
    return sampleIds
      .map((id) => {
        const originalSpec = generateSneakerSpec(id); const spec = {...originalSpec, mktApprovedExhibition: true};
        const basePriceSol =
          spec.rarity === 'COMMON'
            ? 0.45
            : spec.rarity === 'UNCOMMON'
            ? 1.2
            : spec.rarity === 'RARE'
            ? 3.5
            : spec.rarity === 'SUPER RARE'
            ? 9.8
            : 28.0;
        return {
          listingId: `GENESIS-${spec.formattedId}`,
          spec,
          level: 1,
          mintCount: 0,
          maxMint: 7,
          priceSol: basePriceSol + (legacyIds.includes(id) ? legacyIds.indexOf(id) : id % 10) * 0.05,
          sellerType: 'Official Genesis Treasury (Multisig)',
        };
      })
      .filter((item) => {
        if (marketRarity !== 'ALL' && item.spec.rarity !== marketRarity) return false;
        if (marketType !== 'ALL' && item.spec.type !== marketType) return false;
        return true;
      })
      .sort((a, b) => {
        if (marketSort === 'price_asc') return a.priceSol - b.priceSol;
        if (marketSort === 'price_desc') return b.priceSol - a.priceSol;
        return a.spec.designId - b.spec.designId;
      });
  }, [mktExhibitionHour, marketRarity, marketType, marketSort]);

  // --------------------------------------------------------------------------
  // G. RENDER HELPERS & SUB-VIEWS
  // --------------------------------------------------------------------------
function syncSakuraLabelCanvas(event) {
  const img = event.currentTarget;
  const frame = img.closest('.v4-art-frame');
  if (!frame) return;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    if (!ctx || !img.naturalWidth) return;
    ctx.drawImage(img, 0, 0, img.naturalWidth, 1, 0, 0, 64, 1);
    const pixels = ctx.getImageData(0, 0, 64, 1).data;
    const stops = Array.from({length:64}, (_, i) => {
      const j = i * 4;
      return `rgba(${pixels[j]},${pixels[j+1]},${pixels[j+2]},${pixels[j+3]/255}) ${i/63*100}%`;
    });
    frame.style.setProperty('--v15-art-edge', `linear-gradient(90deg,${stops.join(',')})`);
  } catch {
    frame.style.removeProperty('--v15-art-edge');
  }
}

  const formatAddress = (addr) => (addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : '未接続');

  return (
    <div data-mkt-royal-stage="2" data-mkt-tab={activeTab} data-mkt-home={activeTab === 'home' ? 'true' : 'false'} className="min-h-screen bg-[#FFF5F8] text-[#49333F] font-sans antialiased selection:bg-[#F5B8D0] selection:text-[#49333F] pb-24">
      {/* Subtle Ambient Background Gradient */}
      <div
        className="v15-ambient fixed inset-0 pointer-events-none z-0 opacity-70"
        style={{
          background:
            'radial-gradient(circle at 15% 10%, #F9D5E5 0%, transparent 42%), radial-gradient(circle at 85% 20%, #E6D9FF 0%, transparent 38%), radial-gradient(circle at 50% 90%, #D5F5E3 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 bg-amber-50 border-b border-amber-200 text-amber-900 text-xs text-center p-2">開発プレビュー・Devnetテスト送金・Swap｜Spending入出金は1人用テストサーバー接続時のみ。NFT売買・報酬配布は未実装。実資金を送らないでください。</div>
      {/* Toast Notification Banner */}
      {toastBanner && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md">
          <div
            className={`px-4 py-3 rounded-2xl shadow-lg border backdrop-blur-md flex items-center gap-3 text-sm font-medium transition-all ${
              toastBanner.type === 'error'
                ? 'bg-white/95 border-rose-300 text-rose-800'
                : toastBanner.type === 'success'
                ? 'bg-white/95 border-[#88D8B0] text-[#23533A]'
                : 'bg-white/95 border-[#F5B8D0] text-[#49333F]'
            }`}
          >
            {toastBanner.type === 'error' ? (
              <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0" />
            ) : (
              <Sparkles className="w-5 h-5 text-[#EC78A7] shrink-0" />
            )}
            <span className="flex-1">{toastBanner.message}</span>
            <button onClick={() => setToastBanner(null)} className="text-xs opacity-60 hover:opacity-100">
              ✕
            </button>
          </div>
        </div>
      )}

      {import.meta.env.VITE_MKT_UI_PREVIEW === '1' && <div className="royal-preview-version" role="status">UI STAGE6 · LOCAL PREVIEW</div>}
      {/* ====================================================================
          TOP HEADER BAR (User Profile, Balances, Energy, Notifications, Settings)
          ==================================================================== */}
      {activeTab === 'home' ? <header className="v3-live-header">
        <button type="button" className="v3-live-brand" aria-label="プロフィール編集" onClick={openPlayerProfile}>{validAvatar(playerProfile.profile?.avatar)?<span className="mkt-home-avatar"><img src={playerProfile.profile.avatar} alt="プロフィール写真"/></span>:<span className="v15-logo"><Crown aria-hidden="true"/></span>}<span className="v15-brand-copy"><strong>MKT WORLD</strong><small>MOVE TO EARN</small></span></button>
        <button type="button" className="v3-live-notice" aria-label="通知" onClick={()=>setShowNotificationsModal(true)}><Bell aria-hidden="true"/></button>
        <button type="button" className="v3-live-profile" aria-label="プロフィール" onClick={openPlayerProfile}><User aria-hidden="true"/></button>
        <button type="button" className="v3-live-settings" aria-label="設定" onClick={()=>setShowSettingsModal(true)}><Settings aria-hidden="true"/></button>
      </header> : activeTab === 'sneakers' ? null : (      <header className="mkt-sakura-header sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-[#F5B8D0]/60">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          {/* Left: Brand & Player Level Pill */}
          <div className="royal-secondary-brand flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-2 text-left group"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F9D5E5] via-[#EC78A7] to-[#D4AF37] p-[1.5px] shadow-sm">
                <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center">
                  <Crown className="w-5 h-5 text-[#EC78A7]" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold tracking-wider text-sm sm:text-base text-[#49333F]">
                    MKT WORLD
                  </span>
                  <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F9D5E5] text-[#49333F]">
                    Lv.{playerStats.level}
                  </span>
                </div>
                <p className="text-[10px] tracking-[0.18em] text-[#EC78A7] font-semibold">
                  {t.subtitle === 'MOVE TO EARN' ? 'MOVE TO EARN' : t.subtitle}
                </p>
              </div>
            </button>
          </div>

          {/* Center: Compact Token Pills (MKT & MKW - Real Balances) */}
          <div className="hidden md:flex items-center gap-2">
            {/* MKT Gold Coin Pill */}
            <button
              onClick={() => setActiveTab('wallet')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFDF7] border border-[#D4AF37]/60 shadow-xs hover:bg-[#FFF8E7] transition"
            >
              <span className="royal-coin royal-coin-mkt" aria-hidden="true"/>
              <span className="text-xs font-bold text-[#49333F]">
                {spendingText('MKT')} <span className="text-[#B8860B]">MKT</span>
              </span>
            </button>

            {/* MKW Silver Coin Pill */}
            <button
              onClick={() => setActiveTab('wallet')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#C0C0C0]/80 shadow-xs hover:bg-[#FFF5F8] transition"
            >
              <span className="royal-coin royal-coin-mkw" aria-hidden="true"/>
              <span className="text-xs font-bold text-[#49333F]">
                {spendingText('MKW')} <span className="text-slate-500">MKW</span>
              </span>
            </button>
          </div>

          {/* Right: Wallet Status + Notification + Profile + Settings */}
          <div className="flex items-center gap-1.5 sm:gap-2">


            <button
              onClick={() => setShowNotificationsModal(true)}
              aria-label="Notifications"
              className="relative p-2 rounded-full bg-white border border-[#F5B8D0]/70 hover:bg-[#FFF5F8] transition"
            >
              <Bell className="w-4 h-4 text-[#49333F]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#EC78A7]" />
            </button>

            <button
              onClick={openPlayerProfile}
              aria-label="Profile"
              className="p-2 rounded-full bg-white border border-[#F5B8D0]/70 hover:bg-[#FFF5F8] transition"
            >
              <User className="w-4 h-4 text-[#49333F]" />
            </button>

            <button
              onClick={() => setShowSettingsModal(true)}
              aria-label="Settings"
              className="p-2 rounded-full bg-white border border-[#F5B8D0]/70 hover:bg-[#FFF5F8] transition"
            >
              <Settings className="w-4 h-4 text-[#49333F]" />
            </button>
          </div>
        </div>
      </header>)}


      {/* ====================================================================
          MAIN CONTENT AREA (5 TABS)
          ==================================================================== */}
      <main className={`relative z-10 max-w-4xl mx-auto px-4 pt-5 space-y-5 ${activeTab === 'home' ? 'v3-live-main' : activeTab === 'sneakers' ? 'myshoes-v206-main' : ''}`}>
        {/* ------------------------------------------------------------------
            TAB 1: HOME SCREEN
            ------------------------------------------------------------------ */}
        {activeTab === 'home' && (
          <div className="mkt-sakura-home v3-live-home mkt-v3 space-y-5">
            <div className="royal-home-balances" aria-label="Spending 残高">
              {['MKT','MKW'].map(asset=><button type="button" key={asset} data-coin={asset} onClick={()=>{setWalletSubTab('spending');setActiveTab('wallet')}}><span className="sr-only">{asset} Spending 残高</span><strong>{spendingText(asset)}</strong></button>)}
            </div>
            <div className="royal-home-topmeters"><RoyalHomeMeter kind="energy" label="エナジー" value={playerStats.currentEnergy} max={playerStats.maxEnergy}/><RoyalHomeMeter kind="fever" label="フィーバー" value={playerStats.fever?.active?100:playerStats.fever?.percent} max={100} active={playerStats.fever?.active} multiplier={playerStats.fever?.multiplier}/></div>
            {/* CENTER STAGE: EQUIPPED SNEAKER OR MANDATORY MARKETPLACE GATE */}
            {(<div className="v4-player-strip" aria-label="プレイヤー進捗">
                    <span className="v4-stat-chip"><span className="v7-stat-label"><Footprints aria-hidden="true"/>累計距離</span><b>{gameSession && Number.isFinite(playerStats.totalDistanceKm) ? playerStats.totalDistanceKm.toFixed(3) : '—'} km</b></span>
                    <span className="v4-stat-chip"><span className="v7-stat-label"><Clock aria-hidden="true"/>継続日数</span><b>{gameSession && Number.isFinite(playerStats.streakDays) ? playerStats.streakDays : '—'} 日</b></span>
                    <span className="v4-stat-chip"><span className="v7-stat-label"><Star aria-hidden="true"/>プレイヤー</span><b>Lv.{gameSession && Number.isFinite(playerStats.totalDistanceKm) ? Math.floor(playerStats.totalDistanceKm / 2) + 1 : '—'}</b></span>
                  </div>)}
<section data-v3-rank={equippedSneaker?.rarity || "NONE"} className="mkt-sakura-hero v3-live-hero bg-white/95 backdrop-blur-xl rounded-[32px] p-4 sm:p-6 border border-[#F5B8D0] shadow-[0_18px_45px_rgba(236,120,167,0.16)] relative overflow-hidden">
              {/* Subtle Pearl Shimmer Corner */}
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-gradient-to-br from-[#F9D5E5]/60 to-[#E6D9FF]/40 blur-2xl pointer-events-none" />

              {!equippedSneaker ? (
                /* STRICT ZERO-FAKE EMPTY STATE: NO FREE STARTER SHOES */
                <div className="text-center max-w-lg mx-auto py-4 space-y-5 relative z-10">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF5F8] border border-[#F5B8D0] text-xs font-bold text-[#EC78A7]">
                    <Lock className="w-3.5 h-3.5" />
                    <span>{
  coreNftStatus==='checking'
   ?'NFT所有権を確認中'
   :coreNftStatus==='error'
   ?'NFT確認に失敗しました'
   :ownedSneakers.length>0
   ?'NFTシューズ未装備'
   :!walletState.connected
   ?'ウォレット未接続'
   :network!=='devnet'
   ?'Devnetへの接続が必要です'
   :coreNftStatus==='not-owned'
   ?'対象NFTシューズ未所有'
   :'NFT所有権の確認待ち'
 }</span>
                  </div>

                  {/* Silhouette Preview Frame (Explicitly labeled as unowned silhouette) */}
                  <div className="royal-empty-stage relative mx-auto flex flex-col items-center justify-center">
                    <Footprints className="w-12 h-12 text-[#EC78A7]/40 mb-2" />
                    <span className="text-sm font-bold text-[#861c47]">シューズ未装備</span>
                    <span className="text-[10px] text-[#49333F]/45">
                      初期無料配布なし • オンチェーン所有権必須
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h1 className="text-xl sm:text-2xl font-extrabold text-[#49333F]">
                      {ownedSneakers.length>0
                       ?'シューズを装備してください'
                       :coreNftStatus==='checking'
                       ?'シューズを確認しています'
                       :coreNftStatus==='error'
                       ?'NFTの確認に失敗しました'
                       :!walletState.connected?'ウォレットを接続してください':t.buyPrompt}
                    </h1>
                    <p className="text-xs sm:text-sm text-[#49333F]/75 leading-relaxed">
                      {ownedSneakers.length>0
                       ?'マイシューズから装備できます。'
                       :coreNftStatus==='checking'
                       ?'所有権確認が完了するまでお待ちください。'
                       :coreNftStatus==='error'
                       ?'通信状況を確認して再取得してください。'
                       :!walletState.connected?'接続後、所有するシューズを確認できます。':t.buyPromptSub}
                    </p>
                  </div>

                  {ownedSneakers.length>0&&(
                    <button
                      type="button"
                      onClick={()=>setActiveTab('sneakers')}
                      className="w-full px-5 py-3 rounded-full bg-[#EC78A7] text-white font-bold text-sm"
                    >
                      マイシューズから装備する
                    </button>
                  )}

                  {walletState.connected&&
                   network==='devnet'&&
                   coreNftStatus!=='checking'&&
                   ownedSneakers.length===0&&(
                    <button
                      type="button"
                      onClick={()=>setCoreNftRetry(n=>n+1)}
                      className="w-full px-5 py-3 rounded-full border border-[#EC78A7] bg-white text-[#C75B91] font-bold text-sm"
                    >
                      NFTシューズを再確認
                    </button>
                  )}

                  {/* Step Checklist Pill Bar */}
                  <div className="flex flex-wrap items-center justify-center gap-2 text-[11px]">
                    <span
                      className={`px-2.5 py-1 rounded-full border ${
                        (accountCreated||!!playerProfile.profile?.nickname)
                          ? 'bg-[#D5F5E3] border-[#88D8B0] text-[#23533A]'
                          : 'bg-[#FFF5F8] border-[#F5B8D0] text-[#49333F]/70'
                      }`}
                    >
                      1. アカウント登録
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full border ${
                        walletState.connected
                          ? 'bg-[#D5F5E3] border-[#88D8B0] text-[#23533A]'
                          : 'bg-[#FFF5F8] border-[#F5B8D0] text-[#49333F]/70'
                      }`}
                    >
                      2. Solanaウォレット署名
                    </span>
                    <span className="px-2.5 py-1 rounded-full border bg-[#FFF5F8] border-[#F5B8D0] text-[#49333F]/70">
                      3. NFTシューズ購入
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                    {!walletState.connected && (
                      <button
                        onClick={() => setShowOnboardingModal(true)}
                        className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white border-2 border-[#EC78A7] text-[#49333F] font-bold text-sm hover:bg-[#FFF5F8] transition shadow-xs"
                      >
                        ウォレット接続・署名へ
                      </button>
                    )}
                    <button
                      onClick={() => setActiveTab('market')}
                      className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#EC78A7] to-[#D96B98] text-white font-bold text-sm shadow-[0_8px_20px_rgba(236,120,167,0.4)] hover:brightness-105 transition flex items-center justify-center gap-2"
                    >
                      <Store className="w-4 h-4" />
                      <span>{t.goToMarket}</span>
                    </button>
                  </div>


                </div>
              ) : (
                /* EQUIPPED SNEAKER VIEW (When real on-chain NFT is verified) */
                <div className="v3-live-equipped">

                  <div className="v4-art-frame" key={testShoeDesigns.awaitingDesign(equippedSneaker) ? "design-pending" : (equippedDisplay.image || "fallback")}>
<div className="v7-shoe-labels"><span className="v3-pill v3-rank v4-frame-pill v4-frame-left">{equippedSneaker.rarity}</span><span className="v3-pill v4-shoe-level v4-frame-pill v4-frame-right">Lv.{equippedSneaker.level} / 30</span></div>
                    <button type="button" className="v3-art-button" onClick={openShoeEditor} aria-label="シューズ変更・育成ステータス確認">
                      {testShoeDesigns.awaitingDesign(equippedSneaker) ? <div className="v3-live-fallback" role="status">シューズデザイン確認中</div> : equippedSneaker.image ? <img src={ownedDisplayArt(equippedDisplay, import.meta.env.BASE_URL)} className="v3-art" onLoad={syncSakuraLabelCanvas} alt={equippedDisplay.name}/> : <div className="v3-live-fallback"><SneakerSVG spec={equippedSneaker} size={200}/></div>}
                    </button>
                    <button type="button" className="royal-shoe-arrow royal-shoe-prev" aria-label="前の所有シューズを装備" disabled={gpsSession.active||profileBusy||repairBusy||coreNftStatus!=='verified'||ownedSneakers.length<2} onClick={()=>switchHomeShoe(-1)}>‹</button>
                    <button type="button" className="royal-shoe-arrow royal-shoe-next" aria-label="次の所有シューズを装備" disabled={gpsSession.active||profileBusy||repairBusy||coreNftStatus!=='verified'||ownedSneakers.length<2} onClick={()=>switchHomeShoe(1)}>›</button>
                  </div>

<button type="button" className="v3-live-name-button" onClick={openShoeEditor} aria-label="シューズ変更・育成ステータス確認">
                    <h2 className="v3-name">{testShoeDesigns.awaitingDesign(equippedSneaker) ? "デザイン確認待ち" : String(equippedDisplay.name ?? "").replace(/\s*#\d+\s*$/, "")}</h2>
                    <div className="v3-id">{equippedSneaker.formattedId} / {String(equippedSneaker.type || '').toUpperCase()}</div>
                  </button>
                  <button type="button" className="royal-edit-button" onClick={openShoeEditor}><img src={import.meta.env.BASE_URL+'mkt-sakura-2027/home-edit-button.png'} alt="シューズ編集"/></button>
                </div>
              )}
<div className="relative z-10 mt-3 space-y-3 mkt-sakura-controls"><button

onClick={() => {
  unlockWalkSound();
  startRealGpsWalk();
}}

                disabled={!equippedSneaker || gpsSession.active}
                className={`w-full px-6 py-3 rounded-full font-black tracking-widest text-base transition flex flex-col items-center justify-center ${
                  equippedSneaker && !gpsSession.active
                    ? 'bg-gradient-to-r from-[#EC78A7] via-[#F08AB4] to-[#D4AF37] text-white shadow-[0_10px_28px_rgba(236,120,167,0.45)] hover:scale-[1.02]'
                    : 'bg-[#F9D5E5]/60 text-[#49333F]/45 border border-[#F5B8D0] cursor-not-allowed'
                }`}
              >
                <img className="v3-live-start-art" src={sakuraStart} alt={t.startWalk}/>
                {!equippedSneaker && (
                  <span className="text-[10px] font-semibold tracking-normal mt-0.5">
                    {t.noSneakerLocked}
                  </span>
                )}
              </button>
</div>
            </section>
{equippedSneaker&&<div className="royal-home-durability"><span>耐久値</span><strong>{equippedSneaker?.durability ?? (playerStats.sneakerCount===1 ? playerStats.serverShoeDurability : null) ?? '—'} / 100</strong></div>}
{walletState.connected && network==='devnet' && (syncStatus==='error'||syncStatus==='auth'||gameConnectionStatus==='error') && <button type="button" onClick={()=>setShowSettingsModal(true)} className="text-xs text-rose-700 underline">同期を確認</button>}
{equippedSneaker&&coreNftStatus==='verified'&&<div className="royal-home-details">
  <ExplorationEquipmentPanel key={JSON.stringify([gameSession?.wallet,equippedSneaker.nftId,network])} shoeAssetId={equippedSneaker.nftId} session={gameSession} getAuth={()=>gameSessionRef.current} request={gameApi} enabled={network==='devnet'&&walletState.connected&&gameSession?.wallet===walletState.publicKey} walking={gpsSession.active} readOnly onOpenEditor={openShoeEditor}/>
  <ShoeGrowth profile={equippedSneaker} mode="summary"/>
</div>}
<button type="button" className="v3-live-mission" onClick={()=>setActiveTab('mission')}><img src={sakuraMission} alt="今月のミッション 今日もコツコツ歩行"/></button>

            {/* REAL GPS LIVE TELEMETRY PANEL (When GPS Walk is Active) */}

{walkResult && createWalkPortal(
  <WalkResult result={walkResult} fever={playerStats.fever} onClose={()=>setWalkResult(null)}/>,document.body
)}
<NetworkNotice
  active={gpsSession.active}
  recovering={Boolean(
    serverWalkRef.current?.recovering
  )}
  recoveryStatus={
    gpsSession.recoveryNotice || null
  }
/>

{gpsSession.active && !walkResult && createWalkPortal(
  <WalkingScreen
routePoints={gpsSession.routePoints}
    sessionId={walkUiStartRef.current?.sessionId}
    earnedMkw={
      Number.isFinite(playerStats.mkwBalance) &&
      Number.isFinite(walkUiStartRef.current?.balance)
        ? Math.max(0, Math.round(
            (playerStats.mkwBalance -
              walkUiStartRef.current.balance) * 100
          ) / 100)
        : undefined
    }
    energyNow={playerStats.currentEnergy}
    energyMax={playerStats.maxEnergy}
    elapsedSeconds={gpsSession.elapsedSeconds}
    gpsAccuracy={gpsSession.signalAccuracy}
    gpsSignalAt={gpsSession.signalAt}
    speedKmh={gpsSession.currentSpeedKmh}
    distanceKm={(gpsSession.confirmedMeters ?? 0) / 1000}
    totalBalance={playerStats.mkwBalance}
    todayMkw={playerStats.todayMkw}
    todayLimit={playerStats.dailyLimitMKW}
    fever={playerStats.fever}
    durability={playerStats.serverShoeDurability}
    shoe={equippedSneaker ? {
      ...equippedSneaker,
      imageUrl: [
        equippedSneaker.imageUrl,
        equippedSneaker.image,
        equippedSneaker.imageUri,
        equippedSneaker.imageURI
      ].find(v => typeof v === 'string' && v.length > 0)
    } : null}
    paused={getDisplayPaused(
      serverWalkRef.current,
      gpsSession.paused
    )}
    busy={walkUiFinishing}
    targetKm={2}
    statusMessage={gpsSession.statusMessage}
    onPause={() => {
  const walk = serverWalkRef.current;

  const control = toggleWalkPause(
    walk,
    serverWalkPausedRef.current,
    navigator.onLine === false
  );

  if (!control) return;

  if (
    navigator.onLine === false &&
    !control.requestedPaused &&
    !walk.recovering
  ) {
    walk.recovering = true;
    walk.failed = true;
    walk.nextRecoveryAt = 0;
  }

  serverWalkPausedRef.current = control.paused;

  setGpsSession(p => ({
    ...p,
    paused: control.paused,
    lastCoords: null,
    currentSpeedKmh: 0,
    statusMessage: control.statusMessage
  }));
}}
    onFinish={async (measuredSteps) => {
      if (walkResultBusy.current) return;
      walkResultBusy.current=true;
      setWalkUiFinishing(true);
      try {
        await stopRealGpsWalk(measuredSteps);
      } finally {
        walkResultBusy.current=false;
        setWalkUiFinishing(false);
      }
    }}
  />,
  document.body
)}

{gpsSession.active && (
              <section className="bg-white rounded-3xl p-5 border-2 border-[#EC78A7] shadow-lg space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Radio className="w-5 h-5 text-[#EC78A7] animate-pulse" />
                    <span className="font-extrabold text-sm">リアルタイムGPS計測中</span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#D5F5E3] text-[#23533A] font-bold">
                    GPS誤差: {gpsSession.accuracyMeters !== null ? `${gpsSession.accuracyMeters}m` : '測位中'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-2xl bg-[#FFF5F8]">
                    <p className="text-[11px] text-[#49333F]/70">移動距離</p>
                    <p className="text-xl font-black text-[#49333F]">
                      {(gpsSession.distanceMeters / 1000).toFixed(3)} <span className="text-xs">km</span>
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FFF5F8]">
                    <p className="text-[11px] text-[#49333F]/70">現在速度</p>
                    <p className="text-xl font-black text-[#EC78A7]">
                      {gpsSession.currentSpeedKmh.toFixed(1)} <span className="text-xs">km/h</span>
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FFF5F8]">
                    <p className="text-[11px] text-[#49333F]/70">経過時間</p>
                    <p className="text-xl font-black text-[#49333F]">
                      {Math.floor(gpsSession.elapsedSeconds / 60)}:
                      {String(gpsSession.elapsedSeconds % 60).padStart(2, '0')}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#49333F]/80 bg-[#FFF5F8] px-3 py-2 rounded-xl border border-[#F5B8D0]">
                  {gpsSession.statusMessage}
                </p>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
  const walk = serverWalkRef.current;

  const control = toggleWalkPause(
    walk,
    serverWalkPausedRef.current,
    navigator.onLine === false
  );

  if (!control) return;

  if (
    navigator.onLine === false &&
    !control.requestedPaused &&
    !walk.recovering
  ) {
    walk.recovering = true;
    walk.failed = true;
    walk.nextRecoveryAt = 0;
  }

  serverWalkPausedRef.current = control.paused;

  setGpsSession(p => ({
    ...p,
    paused: control.paused,
    lastCoords: null,
    currentSpeedKmh: 0,
    statusMessage: control.statusMessage
  }));
}}
                    className="px-5 py-2.5 rounded-full bg-[#F9D5E5] font-bold text-xs flex items-center gap-1.5"
                  >
                    {getDisplayPaused(
                      serverWalkRef.current,
                      gpsSession.paused
                    ) ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    <span>{getDisplayPaused(
                      serverWalkRef.current,
                      gpsSession.paused
                    ) ? '再開' : '一時停止'}</span>
                  </button>
                  <button
                    onClick={stopRealGpsWalk}
                    className="px-5 py-2.5 rounded-full bg-[#49333F] text-white font-bold text-xs flex items-center gap-1.5"
                  >
                    <Square className="w-4 h-4" />
                    <span>終了</span>
                  </button>
                </div>
              </section>
            )}

          </div>
        )}

        {/* ------------------------------------------------------------------
            TAB 2: SNEAKERS (COLLECTION, 100K CATALOG, UPGRADE, MINT, EVOLUTION)
            ------------------------------------------------------------------ */}
        {activeTab === 'sneakers' && (
          <div className="premium-v1-page premium-v1-sneakers mkt-v20 space-y-3">
            <button type="button" className="royal-edit-back" onClick={()=>setActiveTab('home')}>‹ ホームに戻る</button><h1 className="royal-editor-title">シューズ編集</h1>

    {(coreNftStatus !== 'verified' || ownedSneakers.length === 0) && (<div className="mkt-shoe-tools-v198 v136-tools"><button type="button" aria-label="通知" onClick={()=>setShowNotificationsModal(true)}><Bell aria-hidden="true"/></button>
<button type="button" aria-label="プロフィール" onClick={openPlayerProfile}><User aria-hidden="true"/></button>
<button type="button" aria-label="設定" onClick={()=>setShowSettingsModal(true)}><Settings aria-hidden="true"/></button></div>)}
{/* MKT_NFT_EQUIP_UI */}
{coreNftStatus === 'checking' && (
  <p role="status">NFTの所有権を確認中…</p>
)}
{coreNftStatus === 'error' && (
  <p role="alert">NFTの所有権を確認できませんでした。再接続してください。 {coreNftError}</p>
)}


{coreNftStatus === 'verified' && ownedSneakers.map((shoe, index) => {
  if (index !== myShoeIndex) return null;
  const displayShoe=testShoeDesigns.design(shoe);
  const designPending=testShoeDesigns.awaitingDesign(shoe);

  const shoeProfile = (playerStats.shoeProfiles||[]).find(p=>p.assetId===shoe.nftId);
  const durability = shoe.durability ?? (ownedSneakers.length === 1 ? playerStats.serverShoeDurability : null);
  return (
  <div key={shoe.nftId} className="v20-card" data-rarity={String(shoeProfile?.rarity || shoe.rarity).toLowerCase().replace(/[^a-z]/g,'')}>
    <div className="v20-showcase">
<div className="mkt-shoe-tools-v198 v136-tools"><button type="button" aria-label="通知" onClick={()=>setShowNotificationsModal(true)}><Bell aria-hidden="true"/></button>
<button type="button" aria-label="プロフィール" onClick={openPlayerProfile}><User aria-hidden="true"/></button>
<button type="button" aria-label="設定" onClick={()=>setShowSettingsModal(true)}><Settings aria-hidden="true"/></button></div>
<h2 className="v137-shoe-name mkt-art-plate shoe-title-art"><img src={jewelNameArt} alt="" aria-hidden="true"/><span className="mkt-plate-label">{designPending ? "デザイン確認待ち" : String(displayShoe.name ?? "").replace(/\s*#\d+\s*$/, "")} {!designPending && String(displayShoe.name ?? "").match(/#\d+\s*$/) && <small>{String(displayShoe.name).match(/#\d+\s*$/)[0]}</small>}</span></h2>
<div className="v20-art classic-art">{equippedSneakerId !== shoe.nftId && <small>未装備</small>}{designPending ? <div role="status">シューズデザイン確認中</div> : <img src={ownedDisplayArt(displayShoe, import.meta.env.BASE_URL)} className="new-shoe-original" data-premium-art="owned" loading={index === 0 ? 'eager' : 'lazy'} decoding="async" alt={displayShoe.name}/> }</div>
{coreNftStatus === 'verified' && ownedSneakers.length > 0 && (
  <div className="mkt-shoe-switcher-v197">
    <button type="button" aria-label="前のシューズ"
      disabled={ownedSneakers.length < 2}
      onClick={() => setMyShoePage(
        (myShoeIndex + ownedSneakers.length - 1)
        % ownedSneakers.length
      )}>‹</button>
    <div>
      <strong>{myShoeIndex + 1} / {ownedSneakers.length}</strong>
      <small>所有シューズ</small>
    </div>
    <button type="button" aria-label="次のシューズ"
      disabled={ownedSneakers.length < 2}
      onClick={() => setMyShoePage(
        (myShoeIndex + 1) % ownedSneakers.length
      )}>›</button>
  </div>
)}
<div className="v20-info mkt-balanced-info"><p><b>{shoeProfile?.rarity || shoe.rarity}</b> <b>Lv.{shoeProfile?.level ?? shoe.level}/30</b></p>
<div className="flex items-center gap-3">
  <span className="text-sm font-semibold whitespace-nowrap">
    <span className="mkt-dura-label"><svg aria-hidden="true" className="clean-shield" viewBox="0 0 24 24"><path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6z" fill="#f6b4d2" stroke="#b95482" strokeWidth="1.6"/><path d="M12 7v8M8 11h8" stroke="white" strokeLinecap="round" strokeWidth="2"/></svg>耐久値</span><span className="mkt-dura-value">{durability ?? '--'}/100</span>
  </span>
  <div
    className="flex-1 h-3 rounded-full bg-pink-100 overflow-hidden"
    role="progressbar"
    aria-label="シューズ耐久値"
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={durability ?? undefined}
  >
    <div
      className="h-full rounded-full transition-all duration-500"
      style={{
        width: `${Math.max(0, Math.min(100, durability ?? 0))}%`,
        backgroundColor:
          durability == null
            ? '#D1D5DB'
            : durability > 50
              ? '#F5A3C7'
              : durability > 25
                ? '#F5A3C7'
                : '#F5A3C7'
      }}
    />
  </div>
</div>


      <div className="mkt-v134-equip"><button
      onClick={() => saveEquippedSneaker(
        equippedSneakerId === shoe.nftId
          ? null : shoe.nftId
      )}
      type="button" className="v219-jewel v219-equip" data-equipped={equippedSneakerId === shoe.nftId ? "yes" : "no"}>
      <span>{equippedSneakerId === shoe.nftId
        ? '装備解除' : 'シューズを装備する'}</span>
    </button></div></div></div>
    <TestShoeDesignPanel model={testShoeDesigns} shoe={shoe} walking={gpsSession.active}/>
    <ExplorationEquipmentPanel
      key={JSON.stringify([gameSession?.wallet, shoe.nftId, network])}
      shoeAssetId={shoe.nftId}
      session={gameSession}
      getAuth={()=>gameSessionRef.current}
      request={gameApi}
      enabled={network === 'devnet' && walletState.connected && gameSession?.wallet === walletState.publicKey}
      walking={gpsSession.active}
    />
    <ShoeGrowth profile={shoeProfile} busy={profileBusy} balance={playerStats.mkwBalance} onAction={(action,attr)=>changeShoeProfile(shoe.nftId,action,attr)} mode="stats"/>
    <section className="v219-forge" aria-label="シューズを強化する">
      <img className="v219-forgeart" src={myShoesForge} alt="" />
      <div className="v219-controls">
        <ShoeGrowth profile={shoeProfile} busy={profileBusy} balance={playerStats.mkwBalance} onAction={(action,attr)=>changeShoeProfile(shoe.nftId,action,attr)} mode="upgrade"/>
<div className="v219-repairbox">
<div className="v219-repairvalues">

  <div className="v219-moneyrow">
    <span>MKW残高</span>
    <span className="font-bold">
      {Number.isFinite(playerStats.mkwBalance)
        ? playerStats.mkwBalance.toFixed(2)
        : '--'} MKW
    </span>
  </div>

  <div className="v219-moneyrow">
    <span>修理費用</span>
    <span className="font-bold text-[#C75B91]">
      {Number.isInteger(playerStats.serverShoeDurability)
        ? ((100 - playerStats.serverShoeDurability) * 0.5).toFixed(2)
        : '--'} MKW
    </span>
  </div>

</div>
  <button
    type="button"
    onClick={handleShoeRepair}
    disabled={
      repairBusy ||
      !gameSession ||
      !Number.isInteger(playerStats.serverShoeDurability) ||
      playerStats.serverShoeDurability >= 100 ||
      !Number.isFinite(playerStats.mkwBalance) ||
      playerStats.mkwBalance <
        (100 - playerStats.serverShoeDurability) * 0.5
    }
    className="v219-repair"
  >
    {repairBusy
      ? '修理中...'
      : playerStats.serverShoeDurability === 100
        ? '修理不要'
        : '修理'}
  </button>


</div>


      </div>
    </section>
  {repairMessage && (
    <p className="text-xs text-center text-[#C75B91]">
      {repairMessage}
    </p>
  )}
  </div>
  );
})}

{ownedSneakers.length === 0 ? (
              <div className="bg-white/90 rounded-3xl p-8 border border-[#F5B8D0] text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FFF5F8] border border-[#F5B8D0] mx-auto flex items-center justify-center">
                  <Footprints className="w-8 h-8 text-[#EC78A7]" />
                </div>
                <h3 className="text-base font-extrabold">{t.buyPrompt}</h3>
                <p className="text-xs text-[#49333F]/75 max-w-md mx-auto leading-relaxed">
                  現在ウォレットに紐づくNFTシューズは0足です。マーケットプレイスでシューズを購入すると、ステータス割り振り（Efficiency / Luck / Comfort / Resilience / Agility / Charm）、Lv.100育成、ミント、進化機能が有効になります。
                </p>
                <button
                  onClick={() => setActiveTab('market')}
                  className="px-6 py-3 rounded-full bg-[#EC78A7] text-white text-xs font-bold shadow-md hover:brightness-105 transition"
                >
                  {t.goToMarket}
                </button>
              </div>
            ) : null}

            <details className="v20-card v219-hidden" hidden><summary>その他の機能</summary><button type="button" onClick={()=>setShowCatalogModal(true)}>デザイン図鑑を開く</button><p>ミント・進化などの追加機能は開発状況に応じて公開します。</p></details>
          </div>
        )}

        {/* ------------------------------------------------------------------
            TAB 3: NFT MARKETPLACE (REAL ESCROW TRANSPARENCY & FEE SPLIT)
            ------------------------------------------------------------------ */}
        {activeTab === 'mission' && (
          <section className="mkt-missions mkt-sakura-missions" aria-label="ミッション">{activeTab === 'mission' && <div className="mkt-sakura-mission-banner"><img src="/mkt-sakura/ambassador.webp" alt="MKT WORLD アンバサダー"/><div><strong>ミッション</strong><span>今日もコツコツ歩行</span></div></div>}
            <h2>✦ ミッション ✦</h2><p>毎日の一歩を、特別な達成に。</p>
            {[["今日のウォーキング",playerStats.todayDistanceKm,3],["累計ウォーキング",playerStats.totalDistanceKm,100],["連続歩行記録",playerStats.streakDays,7]].map(([label,value,target],i)=>{
              const valid=!!gameSession && Number.isFinite(value);
              return <article key={label}><strong>{label}</strong><p>{valid?`${Number(value).toFixed(i===2?0:2)} / ${target} ${i===2?'日':'km'}`:'ゲーム認証後に表示'}</p><progress max={target} value={valid?Math.min(target,Math.max(0,value)):0}/><small>{valid&&value>=target?'目標達成！':'進捗確認用・報酬未開放'}</small></article>;
            })}
          </section>
        )}
        {activeTab === 'mission' && (<div className="space-y-3" aria-label="歩行・報酬記録">
<section className="grid grid-cols-2 gap-2 bg-white/90 rounded-3xl p-3 border border-[#F5B8D0]/70">              {/* Today's MKW Card */}
              <div className="min-w-0 pr-2">
                <div className="flex flex-wrap items-center gap-1 text-xs text-[#49333F]/70 mb-1">
                  <span className="font-semibold">{t.todayMkw}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FFF5F8] border border-[#F5B8D0]">
                    上限 {playerStats.dailyLimitMKW ?? 0} MKW
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-extrabold text-[#49333F]">
                    {playerStats.todayMkw.toFixed(2)}
                  </span>
                  <span className="text-xs font-bold text-[#EC78A7]">MKW</span>
                </div>

<div id="mkw-reward-gauge"
  className="mt-2 space-y-1">

  <div className="h-2.5 rounded-full bg-[#FCE7F3] overflow-hidden">
    <div
      className="h-full rounded-full bg-[#F5A3C7] transition-all duration-300"
      style={{
        width: `${playerStats.dailyLimitMKW > 0
          ? Math.max(0, Math.min(100,
            playerStats.todayMkw /
            playerStats.dailyLimitMKW * 100))
          : 0}%`
      }}
    />
  </div>

  <p className="text-[10px] text-[#C75B91]">
    {playerStats.testRewardsEnabled
      ? 'テスト報酬有効'
      : 'テスト報酬停止中'}
  </p>
</div>


              </div>

              {/* MKT & MKW Mobile Balances */}
              <div className="min-w-0 pl-2 border-l border-[#F5B8D0]/70 flex flex-col items-center justify-center gap-2">
                <div className="flex items-center justify-center gap-1.5 text-xs text-[#49333F]/70">
                  <span className="font-semibold">アプリ内残高</span>
                  <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                </div>
                <div className="w-full max-w-[112px] text-sm font-bold space-y-2 tabular-nums">
                  <div className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-2 text-base [&>span:last-child]:text-right [&>span:last-child]:break-all">
                    <span className="text-[#B8860B]">MKT</span>
                    <span>{spendingText('MKT')}</span>
                  </div>
                  <div className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-2 text-base [&>span:last-child]:text-right [&>span:last-child]:break-all">
                    <span className="text-slate-500">MKW</span>
                    <span>{
      Number.isFinite(playerStats.mkwBalance)
        ? playerStats.mkwBalance.toFixed(2)
        : '--'
    }</span>
                  </div>
                </div>
              </div>

</section>
            {/* BOTTOM METRICS GRID & LARGE START BUTTON */}
            <section className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3 bg-white/90 rounded-3xl p-3 border border-[#F5B8D0]/70">
              <div className="min-w-0 px-1">
                <p className="text-[11px] text-[#49333F]/65 font-semibold">{t.distance}</p>
                <p className="text-lg font-extrabold mt-0.5">
                  {playerStats.todayDistanceKm.toFixed(2)} <span className="text-xs font-normal">km</span>
                </p>
              </div>
              <div className="min-w-0 px-1">
                <p className="text-[11px] text-[#49333F]/65 font-semibold">{t.exp}</p>
                <p className="text-lg font-extrabold mt-0.5">
                  {playerStats.exp ?? 0} <span className="text-xs font-normal">EXP</span>
                </p>
              </div>
              <div className="min-w-0 px-1">
                <p className="text-[11px] text-[#49333F]/65 font-semibold">{t.calories}</p>
                <p className="text-lg font-extrabold mt-0.5">
                  {Math.round(playerStats.todayDistanceKm * 58)} <span className="text-xs font-normal">kcal</span>
                </p>
              </div>
              <div className="min-w-0 px-1">
                <p className="text-[11px] text-[#49333F]/65 font-semibold">{t.streak}</p>
                <p className="text-lg font-extrabold mt-0.5">
                  {playerStats.streakDays} <span className="text-xs font-normal">日</span>
                </p>
              </div>
            </section>

              <div className="w-full bg-white/90 rounded-3xl p-3 border border-[#F5B8D0] text-center">
  <p className="text-xs text-[#49333F]/70">
    累計歩行距離・レベル進捗
  </p>
  <p className="text-2xl font-black text-[#49333F]">
    {playerStats.totalDistanceKm.toFixed(3)} km
  </p>
  <p className="text-lg font-bold text-[#EC78A7] mt-2">
    プレイヤー Lv.{Math.floor(playerStats.totalDistanceKm / 2) + 1}
  </p>
  <p className="text-xs text-[#49333F]/70 mt-2">
    次のレベルまで残り
    {Math.max(0, Math.ceil(2000 - ((playerStats.totalDistanceKm * 1000) % 2000)))} m
  </p>
  <div className="w-full h-2 bg-pink-100 rounded-full mt-2 overflow-hidden">
    <div className="h-full bg-pink-400 rounded-full"
      style={{ width: `${((playerStats.totalDistanceKm % 2) / 2) * 100}%` }}
    />
  </div>
</div>
<section className="bg-white/90 rounded-3xl p-3 border border-[#F5B8D0]/70">              <div className="space-y-1 text-left">
                <div className="flex items-center justify-start gap-2">
                  <Award className="w-4 h-4 text-[#EC78A7]" />
                  <h3 className="font-bold text-sm">{t.dailyMission}</h3>
                </div>
                <p className="text-xs text-[#49333F]/75">
                  • オンチェーンNFTシューズを1足装備する（進捗: {ownedSneakers.length}/1）
                </p>
                <p className="text-xs text-[#49333F]/75">
                  • 屋外GPS計測で 1.00 km 歩行する（進捗: {playerStats.todayDistanceKm.toFixed(2)}/1.00 km）
                </p>
              </div>

</section>
</div>)}
        {activeTab === 'mint' && (
          <MintLayoutPreview key={equipmentStorageKey||'disconnected'} shoes={coreNftStatus==='verified'?ownedSneakers:[]} displayDesign={testShoeDesigns.design} awaitingDesign={testShoeDesigns.awaitingDesign} />
        )}
        {activeTab === 'market' && (<>
          <div className="royal-home-balances royal-market-balances" aria-label="Spending 残高">{['MKT','MKW'].map(asset=><button type="button" key={asset} data-coin={asset} onClick={()=>{setWalletSubTab('spending');setActiveTab('wallet')}}><span className="sr-only">{asset} Spending 残高</span><strong>{spendingText(asset)}</strong></button>)}</div>
          <ApprovedMarket studioSession={gameSession} studioGetAuth={()=>gameSessionRef.current} studioUrl={gameServerUrl}>
          <div className="space-y-5">

            {/* Marketplace Header & Smart Contract Transparency Banner */}
            <div className="bg-white/95 rounded-3xl p-5 border border-[#F5B8D0] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#49333F]">NFTシューズマーケット</h2>
                  <p className="text-xs text-[#49333F]/70">
                    開発中・Genesis展示専用（売買・エスクロー決済は未開放）
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#FFF5F8] border border-[#F5B8D0]">
                    対応通貨: SOL / USDC {MKT_TOKEN_META.mintAddress ? '/ MKT / MKW' : '(MKT・MKWは発行後に有効化)'}
                  </span>
                </div>
              </div>

              {/* Filter Controls */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                <select
                  value={marketRarity}
                  onChange={(e) => setMarketRarity(e.target.value)}
                  className="px-3 py-2 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] text-xs font-bold text-[#49333F]"
                >
                  <option value="ALL">レアリティ: すべて</option>
                  <option value="COMMON">COMMON (コモン)</option>
                  <option value="UNCOMMON">UNCOMMON (アンコモン)</option>
                  <option value="RARE">RARE (レア)</option>
                  <option value="SUPER RARE">SUPER RARE (スーパーレア)</option>
                  <option value="LEGENDARY">LEGENDARY (レジェンダリー)</option>
                </select>

                <select
                  value={marketType}
                  onChange={(e) => setMarketType(e.target.value)}
                  className="px-3 py-2 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] text-xs font-bold text-[#49333F]"
                >
                  <option value="ALL">種類: すべて</option>
                  <option value="WALKER">WALKER (1-6 km/h)</option>
                  <option value="JOGGER">JOGGER (4-10 km/h)</option>
                  <option value="RUNNER">RUNNER (8-20 km/h)</option>
                  <option value="TRAINER">TRAINER (1-20 km/h)</option>
                </select>

                <select
                  value={marketCurrency}
                  onChange={(e) => setMarketCurrency(e.target.value)}
                  className="px-3 py-2 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] text-xs font-bold text-[#49333F]"
                >
                  <option value="SOL">決済通貨: SOL</option>
                  <option value="USDC">決済通貨: USDC (Circle正規)</option>
                </select>

                <select
                  value={marketSort}
                  onChange={(e) => setMarketSort(e.target.value)}
                  className="px-3 py-2 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] text-xs font-bold text-[#49333F]"
                >
                  <option value="id_asc">デザインID昇順</option>
                  <option value="price_asc">価格が安い順</option>
                  <option value="price_desc">価格が高い順</option>
                </select>
              </div>
            </div>

            <div role="status" style={{fontSize:12,padding:'10px 12px',borderRadius:14,background:'#fff5f8',color:'#76475c'}}>
              運営の展示ラインナップ・全40枠（絞り込み前）<br/>
              45分ごとに40枠更新 ／ 次回 {new Date((mktExhibitionHour+1)*2700000).toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})}<br/>
              展示専用・NFT未発行・売買未開放。入れ替えは売却を意味しません。
            </div>
            {/* Genesis Collection Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {genesisShowcaseListings.map((item) => {
                const rCfg = RARITY_CONFIG[item.spec.rarity];
                return (
                  <div
                    key={item.listingId}
                    className={`bg-white/95 rounded-[28px] p-4 border transition hover:-translate-y-0.5 flex flex-col justify-between ${rCfg.cardGlow}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${rCfg.badgeBg}`}>
                          {item.spec.rarity}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-[#49333F]/70">
                          {item.spec.formattedId}
                        </span>
                      </div>

                      <div
                        onClick={() => setSelectedSneakerDetail(item.spec)}
                        className={`rounded-2xl bg-gradient-to-b ${rCfg.auraGradient} p-3 flex items-center justify-center cursor-pointer relative group`}
                      >
                        <ApprovedExhibitionImage spec={item.spec} size={195} />
                        <span className="absolute bottom-2 right-2 text-[10px] bg-white/85 px-2 py-0.5 rounded-full font-bold opacity-0 group-hover:opacity-100 transition">
                          詳細・ハッシュ検証
                        </span>
                      </div>

                      <div className="mt-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-extrabold text-sm text-[#49333F] truncate">{item.spec.name}</h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FFF5F8] border border-[#F5B8D0]">
                            {item.spec.type}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#49333F]/65 mt-0.5">
                          Lv.{item.level} • Mint {item.mintCount}/{item.maxMint} • 報酬倍率 {rCfg.multiplier}
                        </p>
                      </div>

                      {/* Mini Base Stats */}
                      <div className="grid grid-cols-3 gap-1.5 mt-3 text-[10px]">
                        <div className="bg-[#FFF5F8] rounded-xl px-2 py-1 flex justify-between">
                          <span className="opacity-70">EFF</span>
                          <span className="font-bold">{item.spec.baseStats.efficiency}</span>
                        </div>
                        <div className="bg-[#FFF5F8] rounded-xl px-2 py-1 flex justify-between">
                          <span className="opacity-70">LCK</span>
                          <span className="font-bold">{item.spec.baseStats.luck}</span>
                        </div>
                        <div className="bg-[#FFF5F8] rounded-xl px-2 py-1 flex justify-between">
                          <span className="opacity-70">RES</span>
                          <span className="font-bold">{item.spec.baseStats.resilience}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F5B8D0]/50 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[10px] text-[#49333F]/60">Genesis 予定価格</p>
                        <p className="text-base font-black text-[#49333F]">
                          {marketCurrency === 'SOL'
                            ? `${item.priceSol.toFixed(2)} SOL`
                            : `${(item.priceSol * 145).toFixed(2)} USDC`}
                        </p>
                      </div>
                      <button
                        onClick={() => setEscrowNoticeListing(item)}
                        className="px-4 py-2.5 rounded-full bg-gradient-to-r from-[#EC78A7] to-[#D96B98] text-white text-xs font-bold shadow-sm hover:brightness-105 transition"
                      >
                        購入手続き
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          </ApprovedMarket>
        </>)}

        {/* ------------------------------------------------------------------
            TAB 4: GLOBAL RANKING & LEAGUES
            ------------------------------------------------------------------ */}
        {
          activeTab === 'ranking' && (
            <RoyalRanking
              key={gameSession?.wallet || 'guest'}
              session={gameSession}
              getAuth={()=>gameSessionRef.current}
              serverUrl={gameServerUrl}
            />
          )
        }

        {/* ------------------------------------------------------------------
            TAB 5: WALLET (SPENDING vs VAULT, SOL / USDC / MKT / MKW)
            ------------------------------------------------------------------ */}
        {activeTab === 'wallet' && (
          <div className="premium-v1-page premium-v1-wallet space-y-5">
            <img className="royal-wallet-title" src={import.meta.env.BASE_URL+'mkt-sakura-2027/wallet-title.png'} alt="ウォレット"/>
            <div className="royal-wallet-balances" aria-label="アプリ内残高">
 {['MKT','MKW'].map(asset=><div className="royal-wallet-balance" key={asset} data-coin={asset}><span className="sr-only">{asset} Spending 残高</span><strong>{spendingText(asset)}</strong></div>)}
 </div>
            {/* Top Segmented Toggle: Spending vs Vault */}
            <div className="bg-white/90 p-1.5 rounded-full border border-[#F5B8D0] grid grid-cols-2 max-w-md mx-auto shadow-xs">
              <button
                onClick={() => setWalletSubTab('spending')}
                className={`py-2.5 rounded-full text-xs font-extrabold transition ${
                  walletSubTab === 'spending'
                    ? 'bg-gradient-to-r from-[#F9D5E5] to-[#F5B8D0] text-[#49333F] shadow-xs'
                    : 'text-[#49333F]/65 hover:text-[#49333F]'
                }`}
              >
                {t.spending} (アプリ内アカウント)
              </button>
              <button
                onClick={() => setWalletSubTab('vault')}
                className={`py-2.5 rounded-full text-xs font-extrabold transition ${
                  walletSubTab === 'vault'
                    ? 'bg-gradient-to-r from-[#F9D5E5] to-[#F5B8D0] text-[#49333F] shadow-xs'
                    : 'text-[#49333F]/65 hover:text-[#49333F]'
                }`}
              >
                {t.vault} (オンチェーンウォレット)
              </button>
            </div>

            {/* Wallet Address & RPC Status Bar */}
            <div className="royal-wallet-connection bg-white/95 rounded-3xl p-5 border border-[#F5B8D0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold text-[#EC78A7]">
                  {walletSubTab === 'spending'
                    ? 'SPENDING ACCOUNT (プログラム管理型アプリ内台帳)'
                    : `VAULT ACCOUNT (${SOLANA_NETWORKS[network].label})`}
                </p>
                <p className="text-xs font-mono font-bold text-[#49333F] mt-1 break-all">
                  {walletState.connected
                    ? walletState.publicKey
                    : 'ウォレット未接続 — 接続ボタンからSolanaアカウントを認証してください'}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {walletState.connected ? (
                  <>
                    <button
                      onClick={() => fetchOnChainBalances(walletState.publicKey)}
                      className="p-2.5 rounded-full bg-[#FFF5F8] border border-[#F5B8D0] hover:bg-[#F9D5E5]/50 transition"
                      title="残高を再取得"
                    >
                      <RefreshCw className="w-4 h-4 text-[#49333F]" />
                    </button>
                    <button
                      onClick={handleDisconnectWallet}
                      className="px-3.5 py-2 rounded-full bg-white border border-rose-200 text-rose-600 text-xs font-bold hover:bg-rose-50 transition"
                    >
                      切断
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setShowOnboardingModal(true)}
                    className="px-4 py-2.5 rounded-full bg-[#EC78A7] text-white text-xs font-bold shadow-sm"
                  >
                    {t.connectWallet}
                  </button>
                )}
              </div>
            </div>

            {/* 6 Core Wallet Action Buttons (Receive, Transfer, Swap, Buy, Deposit, Withdraw) */}
            <div className="royal-wallet-actions grid grid-cols-2 gap-2.5">
              {[
                { id: 'receive', label: 'Receive', jp: '受取', icon: ArrowDownLeft },
                { id: 'transfer', label: 'Transfer', jp: '送金', icon: ArrowUpRight },
                { id: 'swap', label: 'Swap', jp: '交換', icon: RefreshCw },
                { id: 'buy', label: 'Buy', jp: '購入', icon: CreditCard },
                { id: 'deposit', label: 'Deposit', jp: '入金', icon: ChevronRight },
                { id: 'withdraw', label: 'Withdraw', jp: '出金', icon: ChevronLeft },
              ].sort((a,b)=>Number(!['deposit','withdraw'].includes(a.id))-Number(!['deposit','withdraw'].includes(b.id))).map((act) => {
                const IconComp = act.icon;
                return (
                  <button
                    key={act.id}
                    data-royal-wallet-action={act.id}
                    onClick={() => setWalletActionModal(act.id)}
                    className="bg-white/95 rounded-2xl p-3 border border-[#F5B8D0]/80 hover:border-[#EC78A7] hover:bg-[#FFF5F8] transition flex flex-col items-center gap-1 shadow-xs"
                  >
                    {['deposit','withdraw'].includes(act.id)?<img className="royal-wallet-action-art" src={import.meta.env.BASE_URL+'mkt-sakura-2027/wallet-'+act.id+'.png'} alt={act.jp}/>:<><div className="w-9 h-9 rounded-full bg-[#FFF5F8] border border-[#F5B8D0] flex items-center justify-center">
                      <IconComp className="w-4 h-4 text-[#EC78A7]" />
                    </div>
                    <span className="text-xs font-extrabold text-[#49333F]">{act.label}</span>
                    <span className="text-[10px] text-[#49333F]/60">{act.jp}</span></>}
                  </button>
                );
              })}
            </div>

            <details className="royal-devnet-lookup"><summary>Devnet テスト残高照会</summary><DevnetBalanceLookup /></details>
            {/* Token Balances Card (SOL, MKW, MKT, USDC) */}
            <div className="bg-white/95 rounded-3xl p-5 border border-[#F5B8D0] space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm">
                  {walletSubTab === 'spending' ? 'Spending 資産残高' : 'Vault オンチェーン資産残高'}
                </h3>
                {vaultBalances.lastFetched && walletSubTab === 'vault' && (
                  <span className="text-[10px] text-[#49333F]/60">最終同期: {vaultBalances.lastFetched}</span>
                )}
              </div>

              {walletSubTab === 'spending' && <p className="text-xs text-[#49333F]/70">{spendingStatusLabel(spendingReady?spendingSnapshot:null)} USDCは未対応です。</p>}
              {walletSubTab === 'spending' && spendingClient && (
                <div
                  role="status"
                  className="rounded-xl border border-[#F5B8D0] bg-[#FFF5F8] px-3 py-2 text-xs text-[#49333F]/80"
                >
                  {spendingEnabled?'Devnet入出金API接続済み':'入出金：安全確認中（停止中）'}
                </div>
              )}
              {walletSubTab === 'vault' && vaultBalances.fetchError && <p className="text-xs text-rose-700" role="alert">{vaultBalances.fetchError}</p>}
              <div className="divide-y divide-[#F5B8D0]/40">
                {/* SOL */}
                <div className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#9945FF] to-[#14F195] text-white font-black text-xs flex items-center justify-center">
                      SOL
                    </div>
                    <div>
                      <p className="text-sm font-extrabold">Solana (SOL)</p>
                      <p className="text-[10px] text-[#49333F]/60">Native Gas & Settlement Token</p>
                    </div>
                  </div>
                  <span className="text-base font-black">
                    {walletSubTab === 'spending' ? spendingText('SOL') : vaultBalances.sol.toFixed(4)} SOL
                  </span>
                </div>

                {/* MKW (Silver Utility Coin) */}
                <div className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="royal-coin royal-coin-mkw" role="img" aria-label="MKW"/>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-extrabold">MKW Token</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-bold">
                          {network === 'devnet' ? 'Devnet テスト用' : t.unissued}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#49333F]/60">Devnet発行済み・Mainnet未発行</p>
                    </div>
                  </div>
                  <span className="text-base font-black">
                    {walletSubTab === 'spending' ? spendingText('MKW') : (!walletState.connected || !vaultBalances.lastFetched || vaultBalances.fetchError || network !== 'devnet' || vaultBalances.mkw == null ? '—' : vaultBalances.mkw)} MKW
                  </span>
                </div>

                {/* MKT (Gold Governance Coin) */}
                <div className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="royal-coin royal-coin-mkt" role="img" aria-label="MKT"/>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-extrabold">MKT Governance</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-bold">
                          {network === 'devnet' ? 'Devnet テスト用' : t.unissued}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#49333F]/60">予定最大供給量: 1,000,000,000 MKT（未設定）</p>
                    </div>
                  </div>
                  <span className="text-base font-black">
                    {walletSubTab === 'spending' ? spendingText('MKT') : (!walletState.connected || !vaultBalances.lastFetched || vaultBalances.fetchError || network !== 'devnet' || vaultBalances.mkt == null ? '—' : vaultBalances.mkt)} MKT
                  </span>
                </div>

                {/* USDC (Circle Official Mint) */}
                <div className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#2775CA] text-white font-black text-xs flex items-center justify-center">
                      USDC
                    </div>
                    <div>
                      <p className="text-sm font-extrabold">USD Coin (USDC)</p>
                      <p className="text-[10px] font-mono text-[#49333F]/60">
                        Mint: {SOLANA_NETWORKS[network].usdcMint.slice(0, 10)}...
                      </p>
                    </div>
                  </div>
                  <span className="text-base font-black">
                    {walletSubTab === 'spending' ? spendingText('USDC') : vaultBalances.usdc.toFixed(2)} USDC
                  </span>
                </div>
              </div>
            </div>

            {/* NFT & Game Assets Summary (Sneakers, Shoeboxes, Badges, Gems) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Sneakers', jp: 'シューズ', count: ownedSneakers.length },
                { label: 'Shoeboxes', jp: 'シューズBOX', count: ownedBoxes.length },
                { label: 'Badges', jp: 'バッジ', count: ownedBadges.length },
                { label: 'Gems', jp: 'ジェム', count: ownedGems.length },
              ].map((asset) => (
                <div
                  key={asset.label}
                  className="bg-white/95 rounded-3xl p-4 border border-[#F5B8D0]/80 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#49333F]">{asset.label}</p>
                    <p className="text-[10px] text-[#49333F]/60">{asset.jp}</p>
                  </div>
                  <span className="text-xl font-black text-[#EC78A7]">{asset.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
          FIXED BOTTOM 5-TAB NAVIGATION BAR
          ==================================================================== */}
      <nav
        data-royal-nav="true" aria-label="Main Navigation"
        className="fixed bottom-0 inset-x-0 z-30 bg-white/90 backdrop-blur-xl border-t border-[#F5B8D0]/80 shadow-[0_-8px_30px_rgba(236,120,167,0.12)]"
      >
        <div className="max-w-4xl mx-auto mkt-six-nav">
          {[
            { id: 'home', label: t.navHome, icon: Home },
            { id: 'mint', label: 'MINT', icon: Footprints },

            { id: 'market', label: t.navMarket, icon: Store },
            { id: 'ranking', label: t.navRanking, icon: Trophy },
            { id: 'wallet', label: t.navWallet, icon: Wallet },
          ].map((nav) => {
            const Icon = nav.icon;
            const active = activeTab === nav.id || (activeTab==='sneakers'&&nav.id==='home');
            return (
              <button
                key={nav.id}
                onClick={() => setActiveTab(nav.id)}
                aria-current={active?'page':undefined}
                data-mkt-nav={nav.id}
                className={`mkt-nav-item py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 transition ${
                  active
                    ? 'bg-gradient-to-b from-[#F9D5E5] to-[#F5B8D0]/80 text-[#49333F] font-extrabold shadow-xs'
                    : 'text-[#49333F]/60 hover:text-[#49333F] hover:bg-[#FFF5F8]'
                }`}
              >
                <span className="mkt-nav-icon">{nav.id==='mint'?<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 15 7 8l4 3 4 1 5 3q2 1 1 4H4q-3 0-1-4Z M9 12l2-2m1 4 2-2m1 4 2-2M4 3v4M2 5h4M19 3v4m-2-2h4"/></svg>:<Icon className="w-5 h-5" />}</span>
                <span className="mkt-nav-label">{nav.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ====================================================================
          MODAL 1: ONBOARDING & SOLANA WALLET AUTHENTICATION
          ==================================================================== */}
      {showProfileModal && (
        <div className="mkt250-overlay" role="dialog" aria-modal="true" aria-label="プロフィール編集">
          <div className="mkt250-sheet">
            <div className="mkt250-heading"><span aria-hidden="true">✦</span><h3>MY PROFILE</h3><button type="button" aria-label="閉じる" onClick={()=>setShowProfileModal(false)}>×</button></div>
            {playerProfile.authenticated ? <PlayerProfileEditor key={gameSession?.wallet} controller={playerProfile}/> : <div className="mkt-profile-editor"><p>ゲーム認証が必要です。</p><button type="button" onClick={()=>{setShowProfileModal(false);setShowOnboardingModal(true);}}>アカウント・ウォレット認証</button></div>}
          </div>
        </div>
      )}
      {showOnboardingModal && (
        <div className="fixed inset-0 z-50 bg-[#49333F]/45 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[32px] max-w-lg w-full p-6 border border-[#F5B8D0] shadow-2xl space-y-5 my-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#49333F]">{playerProfile.authenticated ? "アカウント・ウォレット認証" : t.onboardingTitle}</h3>
              <button
                onClick={() => setShowOnboardingModal(false)}
                className="w-8 h-8 rounded-full bg-[#FFF5F8] flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Step 1: Account Nickname */}
            {playerProfile.authenticated?null:<div className="p-4 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] space-y-2">
              <p className="text-xs font-extrabold text-[#EC78A7]">{t.stepAccount}</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={accountNickname}
                  maxLength={40}
                  onChange={(e) => setAccountNickname(e.target.value)}
                  placeholder="プレイヤー名を入力 (例: SakuraWalker)"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#F5B8D0] text-xs font-medium"
                />
                <button
                  onClick={() => {
                    if (!accountNickname.trim()) {
                      showToast('プレイヤー名を入力してください', 'error');
                      return;
                    }
                    setRegisteredNickname(
                      accountNickname.trim().slice(0,40)
                    );
                    setAccountNickname(
                      accountNickname.trim().slice(0,40)
                    );
                    setAccountCreated(true);
                    showToast('アカウントプロファイルを登録しました', 'success');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#49333F] text-white text-xs font-bold"
                >
                  {accountCreated ? '登録済' : '登録'}
                </button>
              </div>
            </div>}

            {/* Step 2: Terms & Risk Disclosure */}
            <div className="p-4 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] space-y-2">
              <p className="text-xs font-extrabold text-[#EC78A7]">{t.stepTerms}</p>
              <label className="flex items-start gap-2.5 text-xs text-[#49333F]/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 accent-[#EC78A7]"
                />
                <span>
                  暗号資産・NFTの価格変動リスク、GPS位置情報の利用目的、および元本・利益保証がないことに同意します。
                </span>
              </label>
            </div>

            {/* Step 3 & 4: Real Solana Wallet Detection & Signing */}
            <div className="p-4 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-[#EC78A7]">{t.stepWallet}</p>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-[#F5B8D0]">
                  {SOLANA_NETWORKS[network].label}
                </span>
              </div>

              {walletState.detectedProviders.length > 0 ? (
                <div className="space-y-2">
                  {walletState.detectedProviders.map((prov) => (
                    <button
                      key={prov.id}
                      disabled={!termsAccepted || isConnecting}
                      onClick={() => handleConnectSolanaWallet(prov)}
                      className="w-full py-3 px-4 rounded-2xl bg-white border border-[#EC78A7] text-xs font-extrabold text-[#49333F] hover:bg-[#F9D5E5]/40 disabled:opacity-50 flex items-center justify-between"
                    >
                      <span>{prov.name}</span>
                      <span className="text-[#EC78A7]">{isConnecting ? '署名待機中...' : '接続して署名 →'}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-white border border-amber-200 text-xs text-[#49333F]/80 space-y-1.5">
                  <p className="font-bold text-amber-800">
                    ブラウザにSolana対応ウォレットが検出されませんでした
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    MetaMask、Phantom、Solflare等のSolana対応ウォレットを使用してください。スマートフォンの通常ブラウザやPWAからは検出されない場合があります。秘密鍵やシードフレーズの直接入力はセキュリティ保護のため禁止されています。
                  </p>
                </div>
              )}

              {walletError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                  {walletError}
                </div>
              )}

              {walletState.connected && (
                <div className="p-3 rounded-xl bg-[#D5F5E3]/70 border border-[#88D8B0] text-xs text-[#23533A] space-y-1">
                  <p className="font-bold">✓ {gameSession&&gameConnectionStatus==='connected'
                    ?'ゲーム認証済み'
                    :walletState.verifiedSignature
                      ?'ウォレット署名検証完了'
                      :'ウォレット接続済み・ゲーム未認証'} ({walletState.providerName})</p>
                  {!walletState.verifiedSignature&&<button type="button" className="rounded-xl border px-3 py-2" onClick={verifyAssetWallet}>資産操作の本人確認</button>}
                  <p className="font-mono text-[11px] break-all">{walletState.publicKey}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 2: 100,000 PROCEDURAL DESIGN CATALOG EXPLORER (VIRTUALIZED)
          ==================================================================== */}
      {showCatalogModal && (
        <div className="fixed inset-0 z-50 bg-[#49333F]/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
          <div className="bg-[#FFF5F8] rounded-[32px] max-w-4xl w-full max-h-[90vh] flex flex-col border border-[#F5B8D0] shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 bg-white border-b border-[#F5B8D0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#49333F]">
                  {t.catalogExplorer} (全100,000種 • デザインIDカタログ)
                </h3>
                <p className="text-[11px] text-[#49333F]/70">
                  COMMON: 40,000 | UNCOMMON: 30,000 | RARE: 20,000 | SUPER RARE: 9,000 | LEGENDARY: 1,000
                </p>
              </div>
              <button
                onClick={() => setShowCatalogModal(false)}
                className="self-end sm:self-auto px-3.5 py-1.5 rounded-full bg-[#FFF5F8] border border-[#F5B8D0] text-xs font-bold"
              >
                閉じる ✕
              </button>
            </div>

            {/* Search by ID & Rarity Tabs */}
            <div className="p-4 bg-white/80 border-b border-[#F5B8D0]/60 flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#EC78A7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={catalogSearchId}
                  onChange={(e) => setCatalogSearchId(e.target.value)}
                  placeholder="デザインID検索 (1 〜 100000 例: 99888)"
                  className="w-full pl-9 pr-4 py-2 rounded-full bg-[#FFF5F8] border border-[#F5B8D0] text-xs font-bold"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['ALL', 'COMMON', 'UNCOMMON', 'RARE', 'SUPER RARE', 'LEGENDARY'].map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setCatalogRarityFilter(r);
                      setCatalogPage(1);
                      setCatalogSearchId('');
                    }}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold border transition ${
                      catalogRarityFilter === r
                        ? 'bg-[#EC78A7] text-white border-[#EC78A7]'
                        : 'bg-white text-[#49333F] border-[#F5B8D0]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid of Paginated SVG Sneakers */}
            <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 flex-1">
              {visibleCatalogSpecs.map((spec) => {
                const rCfg = RARITY_CONFIG[spec.rarity];
                return (
                  <div
                    key={spec.designId}
                    onClick={() => setSelectedSneakerDetail(spec)}
                    className={`bg-white rounded-2xl p-3 border cursor-pointer hover:scale-[1.02] transition flex flex-col justify-between ${rCfg.cardGlow}`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${rCfg.badgeBg}`}>
                        {spec.rarity}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#49333F]/70">
                        {spec.formattedId}
                      </span>
                    </div>
                    <div className={`rounded-xl bg-gradient-to-b ${rCfg.auraGradient} p-2 flex justify-center`}>
                      <SneakerSVG spec={spec} size={145} />
                    </div>
                    <div className="mt-2">
                      <p className="text-xs font-extrabold truncate">{spec.name}</p>
                      <p className="text-[9px] font-mono text-[#49333F]/60 truncate">
                        SHA-ID: {spec.designHash}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Footer */}
            {!catalogSearchId && (
              <div className="p-3.5 bg-white border-t border-[#F5B8D0] flex items-center justify-between text-xs">
                <button
                  disabled={catalogPage <= 1}
                  onClick={() => setCatalogPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-1.5 rounded-full bg-[#FFF5F8] border border-[#F5B8D0] font-bold disabled:opacity-40"
                >
                  ← 前へ
                </button>
                <span className="font-bold">
                  ページ {catalogPage.toLocaleString()} / {totalCatalogPages.toLocaleString()} （全{' '}
                  {totalCatalogItems.toLocaleString()} 種）
                </span>
                <button
                  disabled={catalogPage >= totalCatalogPages}
                  onClick={() => setCatalogPage((p) => Math.min(totalCatalogPages, p + 1))}
                  className="px-4 py-1.5 rounded-full bg-[#FFF5F8] border border-[#F5B8D0] font-bold disabled:opacity-40"
                >
                  次へ →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 3: SNEAKER DESIGN & METADATA INSPECTOR
          ==================================================================== */}
      {selectedSneakerDetail && (
        <div className="fixed inset-0 z-50 bg-[#49333F]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-md w-full p-6 border border-[#F5B8D0] shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-extrabold px-3 py-1 rounded-full border ${
                  RARITY_CONFIG[selectedSneakerDetail.rarity].badgeBg
                }`}
              >
                {selectedSneakerDetail.rarity} • {selectedSneakerDetail.formattedId}
              </span>
              <button
                onClick={() => setSelectedSneakerDetail(null)}
                className="w-8 h-8 rounded-full bg-[#FFF5F8] font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <div
              className={`rounded-3xl bg-gradient-to-b ${
                RARITY_CONFIG[selectedSneakerDetail.rarity].auraGradient
              } p-5 flex items-center justify-center border border-[#F5B8D0]/60`}
            >
              {selectedSneakerDetail.mktApprovedExhibition ? <ApprovedExhibitionImage spec={selectedSneakerDetail} size={250} /> : <SneakerSVG spec={selectedSneakerDetail} size={250} />}
            </div>

            <div>
              <h4 className="text-lg font-extrabold">{selectedSneakerDetail.name}</h4>
              <p className="text-[11px] font-mono text-[#49333F]/70">
                {selectedSneakerDetail.mktApprovedExhibition ? '展示画像・既存カタログHash: ' : 'Design Hash: '}{selectedSneakerDetail.designHash} • Type: {selectedSneakerDetail.type}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-[#FFF5F8]">
                <span className="text-[#49333F]/60">シルエット:</span>{' '}
                <span className="font-bold">{selectedSneakerDetail.traits.silhouetteLabel}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FFF5F8]">
                <span className="text-[#49333F]/60">付属パーツ:</span>{' '}
                <span className="font-bold">なし（別売り）</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FFF5F8]">
                <span className="text-[#49333F]/60">登録時カラーテーマ:</span>{' '}
                <span className="font-bold">{selectedSneakerDetail.palette.name}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FFF5F8]">
                <span className="text-[#49333F]/60">報酬補正:</span>{' '}
                <span className="font-bold">{RARITY_CONFIG[selectedSneakerDetail.rarity].multiplier}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 4: MARKETPLACE ESCROW & FEE TRANSPARENCY CONFIRMATION
          ==================================================================== */}
      {escrowNoticeListing && (
        <div className="fixed inset-0 z-50 bg-[#49333F]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-md w-full p-6 border border-[#F5B8D0] shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-extrabold">オンチェーン購入・手数料明細</h4>
              <button
                onClick={() => setEscrowNoticeListing(null)}
                className="w-8 h-8 rounded-full bg-[#FFF5F8] font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] flex items-center gap-3">
              <SneakerSVG spec={escrowNoticeListing.spec} size={95} />
              <div>
                <p className="text-xs font-extrabold">{escrowNoticeListing.spec.name}</p>
                <p className="text-[11px] font-mono text-[#49333F]/70">
                  {escrowNoticeListing.spec.formattedId} • {escrowNoticeListing.spec.rarity}
                </p>
                <p className="text-sm font-black text-[#EC78A7] mt-1">
                  {escrowNoticeListing.priceSol.toFixed(2)} SOL
                </p>
              </div>
            </div>

            {/* Fee Breakdown (94% Seller / 2% Platform / 4% Creator) */}
            <div className="p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/50 space-y-1.5 text-xs">
              <p className="font-extrabold text-[#49333F]">{t.feeBreakdown}</p>
              <div className="flex justify-between">
                <span>{t.sellerShare}:</span>
                <span className="font-bold">{(escrowNoticeListing.priceSol * 0.94).toFixed(4)} SOL</span>
              </div>
              <div className="flex justify-between">
                <span>{t.platformFee}:</span>
                <span className="font-bold">{(escrowNoticeListing.priceSol * 0.02).toFixed(4)} SOL</span>
              </div>
              <div className="flex justify-between">
                <span>{t.creatorFee}:</span>
                <span className="font-bold">{(escrowNoticeListing.priceSol * 0.04).toFixed(4)} SOL</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
              <strong>実取引保護ステータス:</strong> ブラウザ単体での架空決済は禁止されています。実際のNFT移転とSOL/USDC決済を実行するには、デプロイ済みのAnchorエスクロープログラムIDおよびウォレット残高が必要です。
            </div>

            <button
              onClick={() => setEscrowNoticeListing(null)}
              className="w-full py-3 rounded-full bg-[#49333F] text-white text-xs font-bold"
            >
              確認して閉じる
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 5: WALLET ACTIONS (RECEIVE / TRANSFER / SWAP / BUY / DEPOSIT / WITHDRAW)
          ==================================================================== */}
      {walletActionModal && (
        <div className="fixed inset-0 z-50 bg-[#49333F]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-md w-full p-6 border border-[#F5B8D0] shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-extrabold uppercase">{walletActionModal}</h4>
              <button
                onClick={() => setWalletActionModal(null)} disabled={transferBusy}
                className="w-8 h-8 rounded-full bg-[#FFF5F8] font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {walletActionModal === 'receive' && (
              <div className="space-y-3 text-center">
                <p className="text-xs text-[#49333F]/75">
                  Solanaネットワーク（{SOLANA_NETWORKS[network].label}）専用の受取アドレスです。
                </p>
                <div className="p-3 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] font-mono text-xs break-all select-all">
                  {walletState.publicKey || 'ウォレットを接続するとSolana公開鍵が表示されます'}
                </div>
              </div>
            )}

            {walletActionModal === 'transfer' && <DevnetTransfer network={network} walletSubTab={walletSubTab} walletState={walletState} connectedProvider={connectedProvider} onRefresh={fetchOnChainBalances} setParentBusy={setTransferBusy}/>}
            {(walletActionModal === 'deposit' || walletActionModal === 'withdraw') &&
              <SpendingTransferPanel
                key={walletActionModal}
                kind={walletActionModal}
                client={spendingClient}
                balances={
                  walletActionModal==='withdraw'
                    ?(spendingReady?spendingSnapshot?.balances:null)
                    :(!vaultBalances.lastFetched||vaultBalances.fetchError
                      ?null
                      :Object.fromEntries(
                        ['SOL','MKT','MKW'].map(asset=>{
                          const value=vaultBalances[asset.toLowerCase()];
                          const decimals=asset==='MKW'?6:9;
                          if(value==null)return [asset,null];
                          const n=Number(value);
                          const raw=Math.floor(n*10**decimals);
                          return [asset,
                            Number.isSafeInteger(raw)&&raw>=0
                              ?String(raw):null];
                        })
                      ))
                }
                enabled={spendingEnabled}
                setParentBusy={setTransferBusy}
                onRefresh={async()=>{
                  await fetchOnChainBalances(walletState.publicKey);
                }}
              />
            }

            {walletActionModal === 'swap' && <DevnetSwap key={walletState.publicKey||'none'} network={network} walletSubTab={walletSubTab} walletState={walletState} connectedProvider={connectedProvider} onRefresh={fetchOnChainBalances} setParentBusy={setTransferBusy}/>}
            {walletActionModal === 'buy' && (
              <div className="p-4 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] text-xs text-[#49333F]/80 space-y-2 leading-relaxed">
                <p className="font-extrabold text-[#49333F]">DEX流動性・法定通貨オンランプ検証</p>
                <p>
                  架空の交換レートや模擬スワップは搭載していません。MKTおよびMKWのSPLトークン発行およびDEX流動性プール（Jupiter / Raydium等）の公開後に実際のレート取得と交換が有効化されます。
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 6: SETTINGS, LANGUAGE, RPC & ADMIN ARCHITECTURE SPEC
          ==================================================================== */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 bg-[#49333F]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="mkt250-settings-sheet bg-white rounded-[32px] max-w-lg w-full p-6 border border-[#F5B8D0] shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-extrabold">SETTINGS / 設定</h4>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="w-8 h-8 rounded-full bg-[#FFF5F8] font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {walletState.connected && network === 'devnet' && (
              <div className="space-y-2 p-3 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0]">
                <p className="text-xs font-extrabold">ゲームデータ同期</p>
                <p className="text-xs text-[#49333F]/70">通常は自動で更新されます。</p>
                <button type="button" disabled={gpsSession.active || repairBusy || profileBusy || gameConnectionStatus==='connecting'}
                  onClick={()=>{if(syncStatus==='auth'||!gameSession) void handleGameLogin();else void syncNowRef.current?.();}}
                  className="w-full py-2 rounded-xl bg-[#EC78A7] text-white text-xs font-bold disabled:opacity-50">
                  {syncStatus==='auth'||!gameSession?'ゲーム再認証':syncStatus==='syncing'?'同期中…':'ゲームデータ更新'}
                </button>
              </div>
            )}

            <div className="mkt-sakura-wallet-setting"><p>ウォレット接続状況：{walletState.connected ? formatAddress(walletState.publicKey) : '未接続'}</p><button type="button" onClick={()=>{setShowSettingsModal(false);setShowOnboardingModal(true);}}>アカウント・ウォレット認証 / 利用規約</button></div>
            <div className="mkt250-settings-links"><button type="button" onClick={()=>{setShowSettingsModal(false);setShowNotificationsModal(true);}}>通知を確認する <span aria-hidden="true">›</span></button><p>効果音の切り替えは歩行画面から行えます。</p></div>
            <MktShoeStudio
              key={gameSession?.wallet || 'guest'}
              session={gameSession}
              getAuth={()=>gameSessionRef.current}
              serverUrl={gameServerUrl}
              settingsEntry={true}
            />

            {/* Language Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#EC78A7]" /> 表示言語 (Language)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { code: 'ja', label: '日本語' },
                  { code: 'en', label: 'English' },
                  { code: 'ko', label: '한국어' },
                  { code: 'zh', label: '中文' },
                ].map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`py-2 rounded-xl text-xs font-bold border ${
                      lang === l.code
                        ? 'bg-[#EC78A7] text-white border-[#EC78A7]'
                        : 'bg-[#FFF5F8] border-[#F5B8D0]'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Solana RPC Cluster Switcher */}
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold flex items-center gap-1.5">
                <Server className="w-4 h-4 text-[#EC78A7]" /> Solana ネットワーク選択
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(SOLANA_NETWORKS).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => { if (network !== key) { handleDisconnectWallet(); setNetwork(key); } }} disabled={isConnecting}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border text-left ${
                      network === key
                        ? 'bg-[#F9D5E5] border-[#EC78A7] text-[#49333F]'
                        : 'bg-[#FFF5F8] border-[#F5B8D0] text-[#49333F]/70'
                    }`}
                  >
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Admin Governance & Full-Stack Production Architecture Summary */}
            <div className="p-4 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] space-y-2 text-xs">
              <p className="font-extrabold text-[#49333F] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#EC78A7]" /> 商用本番システム構成・セキュリティ要件
              </p>
              <ul className="text-[11px] text-[#49333F]/80 space-y-1 list-disc pl-4 leading-relaxed">
                <li>
                  <strong>フロントエンド / モバイル:</strong> React + TypeScript + Tailwind CSS + PWA + Capacitor ネイティブバックグラウンドGPS連携
                </li>
                <li>
                  <strong>バックエンド / DB:</strong> Node.js + PostgreSQL (永続化) + Redis (レート制限・セッション) + サーバー側GPS不正検証・報酬確定エンジン
                </li>
                <li>
                  <strong>スマートコントラクト:</strong> Solana Anchor (Rust) エスクロー売買 (94%/2%/4%自動分配)、マルチシグ運営トレジャリー、SPL MKT/MKW
                </li>
                <li>
                  <strong>運営管理ダッシュボード:</strong> 多要素認証 (MFA)・権限分離・監査ログ必須。一般フロントエンドから管理権限へのアクセスは完全遮断。
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 7: NOTIFICATIONS DRAWER
          ==================================================================== */}
      {showNotificationsModal && (
        <div className="fixed inset-0 z-50 bg-[#49333F]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-md w-full p-6 border border-[#F5B8D0] shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-extrabold">システム通知</h4>
              <button
                onClick={() => setShowNotificationsModal(false)}
                className="w-8 h-8 rounded-full bg-[#FFF5F8] font-bold text-xs"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2.5">
              {notifications.map((n) => (
                <div key={n.id} className="p-3.5 rounded-2xl bg-[#FFF5F8] border border-[#F5B8D0] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#49333F]">{n.title}</span>
                    <span className="text-[10px] text-[#EC78A7] font-bold">{n.time}</span>
                  </div>
                  <p className="text-[11px] text-[#49333F]/80 leading-relaxed">{n.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
