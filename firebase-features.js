import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    deleteDoc,
    addDoc,
    collection,
    query,
    where,
    orderBy,
    limit,
    getDocs,
    onSnapshot,
    serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import {
    AVATAR_OPTIONS,
    DEFAULT_AVATAR,
    sanitizeAvatar,
    randomAvatar,
    renderAvatarSvg
} from './avatar-studio.js?v=2';

const firebaseConfig = {
    projectId: 'medical-laboratory-simulator',
    appId: '1:560516613087:web:f305ccd0b06f69902e7a6a',
    storageBucket: 'medical-laboratory-simulator.firebasestorage.app',
    apiKey: 'AIzaSyC_ujxYz2-UjoBSFbCMPCoiTbQUV3nFxaE',
    authDomain: 'medical-laboratory-simulator.firebaseapp.com',
    messagingSenderId: '560516613087'
};

const USERNAME_EMAIL_DOMAIN = 'users.medlabsim.app';
const USERNAME_PATTERN = /^[A-Za-z0-9_-]{3,24}$/;
const LOCAL_ACHIEVEMENTS_KEY = 'medical-laboratory-simulator-achievements-v1';
const LOCAL_AVATAR_KEY = 'medical-laboratory-simulator-avatar-v1';

/**
 * Editable Achievements Catalog.
 * Add new achievements here anytime — existing players who already meet
 * a new achievement's check(snapshot) condition will unlock it automatically.
 */
const ACHIEVEMENT_CATALOG = [
    // Compliance & Accreditation
    {
        id: 'clia_registered',
        title: 'CLIA Registered',
        description: 'Obtain a CLIA Certificate of Registration to begin laboratory operations.',
        category: 'Compliance',
        icon: '📜',
        points: 100,
        check: s => Boolean(s.complianceState?.certificate)
    },
    {
        id: 'cap_applicant',
        title: 'CAP Candidate',
        description: 'Submit your College of American Pathologists (CAP) accreditation application.',
        category: 'Compliance',
        icon: '🏛️',
        points: 150,
        check: s => s.complianceState?.certificationPath === 'cap' && Number.isFinite(s.complianceState?.capApplicationSubmittedDay)
    },
    {
        id: 'cms_certified',
        title: 'CMS Certified',
        description: 'Pass a CMS State Agency survey and earn a Certificate of Compliance.',
        category: 'Compliance',
        icon: '🛡️',
        points: 250,
        check: s => s.complianceState?.certificate?.grade === 'gold' && s.complianceState?.agency !== 'CAP'
    },
    {
        id: 'cms_renewed',
        title: 'Compliance Renewed',
        description: 'Successfully pass a biennial CMS recertification survey for a second 2-year cycle.',
        category: 'Compliance',
        icon: '🎖️',
        points: 400,
        check: s => s.complianceState?.certificationPath === 'cms' && s.complianceState?.cmsLastInspectionCycle === 'recertification' && s.complianceState?.cmsInspectionStatus === 'complete'
    },
    {
        id: 'cap_accredited',
        title: 'CAP Accredited',
        description: 'Pass a CAP inspection and earn a Certificate of Accreditation.',
        category: 'Compliance',
        icon: '🏆',
        points: 400,
        check: s => s.complianceState?.certificate?.grade === 'gold' && s.complianceState?.agency === 'CAP'
    },
    {
        id: 'cap_renewed',
        title: 'Accreditation Renewed',
        description: 'Successfully pass a CAP reaccreditation inspection for a second cycle.',
        category: 'Compliance',
        icon: '👑',
        points: 500,
        check: s => s.complianceState?.agency === 'CAP' && s.complianceState?.capLastInspectionCycle === 'reaccreditation' && s.complianceState?.capInspectionStatus === 'complete'
    },

    // Instruments & Verification
    {
        id: 'first_instrument',
        title: 'Lab Outfitted',
        description: 'Purchase and place your first analyzer on the laboratory floor.',
        category: 'Instruments',
        icon: '🔬',
        points: 75,
        check: s => Array.isArray(s.ownedInstruments) && s.ownedInstruments.length >= 1
    },
    {
        id: 'first_verification',
        title: 'Method Verified',
        description: 'Complete all 4 CLIA verification studies (Precision, Accuracy, AMR, Reference) on an instrument.',
        category: 'Instruments',
        icon: '✅',
        points: 200,
        check: s => (s.ownedInstruments || []).some(inst => ['Precision', 'Accuracy', 'AMR', 'Reference'].every(k => inst.studies?.[k] === 'Pass'))
    },
    {
        id: 'first_sop',
        title: 'SOP Authorized',
        description: 'Review and sign off on an instrument Standard Operating Procedure as Medical Director.',
        category: 'Instruments',
        icon: '✍️',
        points: 100,
        check: s => (s.ownedInstruments || []).some(inst => Boolean(inst.sopSigned))
    },
    {
        id: 'lis_verified',
        title: 'LIS Interface Live',
        description: 'Verify EHR/LIS result mapping and sign off on interface transmission.',
        category: 'Instruments',
        icon: '🖥️',
        points: 150,
        check: s => (s.ownedInstruments || []).some(inst => Boolean(inst.lisMapping?.signed))
    },
    {
        id: 'first_online',
        title: 'Go-Live!',
        description: 'Bring your first verified, staffed instrument Online for clinical testing.',
        category: 'Instruments',
        icon: '⚡',
        points: 200,
        check: s => (s.ownedInstruments || []).some(inst => inst.status === 'Online')
    },
    {
        id: 'multi_instrument',
        title: 'Full Bench',
        description: 'Operate 3 or more instruments Online at the same time.',
        category: 'Instruments',
        icon: '🏥',
        points: 250,
        check: s => (s.ownedInstruments || []).filter(inst => inst.status === 'Online').length >= 3
    },

    // Quality & Proficiency
    {
        id: 'qc_pt_enrolled',
        title: 'Quality First',
        description: 'Enroll an instrument in both Quality Control (QC) and Proficiency Testing (PT).',
        category: 'Quality',
        icon: '📊',
        points: 125,
        check: s => (s.ownedInstruments || []).some(inst => Boolean(inst.qcEnrolled) && Boolean(inst.ptEnrolled))
    },
    {
        id: 'pt_passed',
        title: 'PT Proficient',
        description: 'Receive a passing Proficiency Testing evaluation on an instrument.',
        category: 'Quality',
        icon: '🎯',
        points: 150,
        check: s => (s.ownedInstruments || []).some(inst => inst.pt === 'Pass' || (inst.ptHistory || []).some(entry => entry.status === 'Pass'))
    },

    // Team, Quizzes & Operations
    {
        id: 'first_hire',
        title: 'Team Builder',
        description: 'Hire your first laboratory staff member.',
        category: 'Operations',
        icon: '🧑‍🔬',
        points: 75,
        check: s => Array.isArray(s.personnel) && s.personnel.length >= 1
    },
    {
        id: 'leadership_team',
        title: 'Lab Leadership',
        description: 'Hire a Lead Tech, LIS Specialist, or QA / Compliance Officer.',
        category: 'Operations',
        icon: '⭐',
        points: 200,
        check: s => (s.personnel || []).some(m => ['lead_tech', 'lis_specialist', 'qa_officer'].includes(m.roleId))
    },
    {
        id: 'quiz_started',
        title: 'Quiz Scholar',
        description: 'Complete at least one Quiz Mode module.',
        category: 'Quizzes',
        icon: '📘',
        points: 100,
        check: s => Array.isArray(s.quizState?.completedModules) && s.quizState.completedModules.length >= 1
    },
    {
        id: 'quiz_master',
        title: 'Westgard Master',
        description: 'Achieve a perfect 100% score on the QC (Westgard Rules) quiz.',
        category: 'Quizzes',
        icon: '🧠',
        points: 300,
        check: s => {
            const qc = (s.quizState?.completedModules || []).find(m => m.module === 'QC');
            return Boolean(qc && qc.possible > 0 && qc.score === qc.possible);
        }
    },
    {
        id: 'lab_veteran',
        title: '30-Day Director',
        description: 'Operate your clinical laboratory through Day 30.',
        category: 'Operations',
        icon: '📅',
        points: 100,
        check: s => Number(s.currentDay) >= 30
    },
    {
        id: 'budget_half_million',
        title: 'Financially Sound',
        description: 'Grow your laboratory budget to $500,000 or more.',
        category: 'Operations',
        icon: '💰',
        points: 200,
        check: s => Number(s.currentBudget) >= 500000
    }
];

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;
let currentProfile = null;
let currentAvatar = loadLocalAvatar();
let draftAvatar = sanitizeAvatar(currentAvatar);
let activeAvatarTab = 'base';
let avatarModalFirstSetup = false;
let unlockedAchievements = loadLocalAchievements();
let cloudSyncTimer = null;
let isApplyingCloudSave = false;
let isAuthFlowBusy = false;
let authModalMode = 'login';
let cachedPlayers = [];
let scoreboardSort = { key: 'totalScore', dir: 'desc' };
let activeAchievementsTab = 'mine';
let selectedShowcaseUid = null;
let activeCategoryFilter = 'All';

// Live LabTeams (Director Lounge + 1-on-1 DMs) state
let liveLoungeMessages = [];
let liveDirectChats = new Map(); // chatId -> { chatId, participants, otherUid, lastSenderUid, lastSenderUsername, lastMessage, updatedAtMs }
let liveDmMessagesByChatId = new Map(); // chatId -> Array<{ id, senderUid, senderUsername, text, createdAtMs }>
let liveLoungeUnsub = null;
let liveDirectChatsUnsub = null;
let liveActiveDmUnsub = null;
let liveActiveDmChatId = null;
let hasHydratedLounge = false;
let hasHydratedDirectChats = false;
let liveChatReadMap = {};

function getChatReadStorageKey(uid) {
    return `medical-laboratory-simulator-statchat-read-v1-${uid || 'guest'}`;
}
function loadLiveChatReadMap(uid) {
    try {
        const raw = localStorage.getItem(getChatReadStorageKey(uid));
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
        return {};
    }
}
function saveLiveChatReadMap() {
    if (!currentUser) return;
    try {
        localStorage.setItem(getChatReadStorageKey(currentUser.uid), JSON.stringify(liveChatReadMap));
    } catch {
        // Ignore storage quota errors
    }
}
function timestampToMs(ts) {
    if (!ts) return 0;
    if (typeof ts.toMillis === 'function') return ts.toMillis();
    if (typeof ts.seconds === 'number') return ts.seconds * 1000;
    const n = Number(ts);
    return Number.isFinite(n) ? n : 0;
}
function makeDmChatId(uidA, uidB) {
    return [String(uidA), String(uidB)].sort().join('__');
}
function getValidCurrentUsername() {
    const raw = currentProfile?.username || (currentUser ? deriveUsernameFromUser(currentUser) : 'Director');
    const clean = String(raw || 'Director').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 24);
    return clean.length >= 3 ? clean : 'Director';
}
function findCachedPlayerByUid(uid) {
    return cachedPlayers.find(p => p.uid === uid) || null;
}
function getAvatarSvgForUid(uid, label = 'Director avatar') {
    if (currentUser && uid === currentUser.uid) {
        return renderAvatarSvg(currentAvatar, { className: 'pixel-avatar-svg', label });
    }
    const p = findCachedPlayerByUid(uid);
    return renderAvatarSvg(p?.avatar || DEFAULT_AVATAR, { className: 'pixel-avatar-svg', label });
}
function stopLiveChatListeners() {
    if (liveLoungeUnsub) { liveLoungeUnsub(); liveLoungeUnsub = null; }
    if (liveDirectChatsUnsub) { liveDirectChatsUnsub(); liveDirectChatsUnsub = null; }
    if (liveActiveDmUnsub) { liveActiveDmUnsub(); liveActiveDmUnsub = null; }
    liveActiveDmChatId = null;
    liveLoungeMessages = [];
    liveDirectChats = new Map();
    liveDmMessagesByChatId = new Map();
    hasHydratedLounge = false;
    hasHydratedDirectChats = false;
    liveChatReadMap = {};
    if (typeof window.onLiveStatChatUpdated === 'function') {
        window.onLiveStatChatUpdated();
    }
}
function attachDirectChatMessagesListener(chatId, force = false) {
    if (!currentUser || !chatId) return;
    if (liveActiveDmChatId === chatId && liveActiveDmUnsub) return;
    if (liveActiveDmUnsub) {
        liveActiveDmUnsub();
        liveActiveDmUnsub = null;
    }
    liveActiveDmChatId = chatId;
    if (!force && !liveDirectChats.has(chatId)) {
        // Parent doc does not exist yet; wait until first message creates it
        if (!liveDmMessagesByChatId.has(chatId)) liveDmMessagesByChatId.set(chatId, []);
        if (typeof window.onLiveStatChatUpdated === 'function') window.onLiveStatChatUpdated();
        return;
    }
    const q = query(
        collection(db, 'directChats', chatId, 'messages'),
        orderBy('createdAt', 'desc'),
        limit(60)
    );
    liveActiveDmUnsub = onSnapshot(q, snapshot => {
        const msgs = snapshot.docs.map(d => {
            const data = d.data() || {};
            return {
                id: d.id,
                senderUid: data.senderUid || '',
                senderUsername: data.senderUsername || 'Director',
                text: data.text || '',
                createdAtMs: timestampToMs(data.createdAt) || Date.now()
            };
        }).reverse();
        liveDmMessagesByChatId.set(chatId, msgs);
        if (typeof window.onLiveStatChatUpdated === 'function') {
            window.onLiveStatChatUpdated();
        }
    }, err => {
        console.warn('Direct chat messages listener error:', err);
    });
}
function startLiveChatListeners(user) {
    stopLiveChatListeners();
    if (!user) return;
    liveChatReadMap = loadLiveChatReadMap(user.uid);

    // Load players list in background so avatars and names are ready in LabTeams
    fetchPlayersList().then(() => {
        if (typeof window.onLiveStatChatUpdated === 'function') window.onLiveStatChatUpdated();
    }).catch(() => {});

    // 1. Director Lounge group chat listener
    const loungeQuery = query(
        collection(db, 'loungeMessages'),
        orderBy('createdAt', 'desc'),
        limit(60)
    );
    liveLoungeUnsub = onSnapshot(loungeQuery, snapshot => {
        const prevLatestId = liveLoungeMessages.length ? liveLoungeMessages[liveLoungeMessages.length - 1].id : null;
        const msgs = snapshot.docs.map(d => {
            const data = d.data() || {};
            return {
                id: d.id,
                senderUid: data.senderUid || '',
                senderUsername: data.senderUsername || 'Director',
                text: data.text || '',
                createdAtMs: timestampToMs(data.createdAt) || Date.now()
            };
        }).reverse();
        liveLoungeMessages = msgs;

        const newest = msgs.length ? msgs[msgs.length - 1] : null;
        if (hasHydratedLounge && newest && newest.id !== prevLatestId && newest.senderUid !== user.uid) {
            if (typeof window.onLiveStatChatIncoming === 'function') {
                window.onLiveStatChatIncoming({
                    threadId: 'live_lounge',
                    senderName: `${newest.senderUsername} · Director Lounge`,
                    badge: 'Director Lounge',
                    preview: newest.text,
                    avatarHtml: `<div class="personnel-role-sprite" aria-hidden="true">${getAvatarSvgForUid(newest.senderUid, `${newest.senderUsername} avatar`)}</div>`
                });
            }
        }
        hasHydratedLounge = true;
        if (typeof window.onLiveStatChatUpdated === 'function') {
            window.onLiveStatChatUpdated();
        }
    }, err => {
        console.warn('Director Lounge listener error:', err);
    });

    // 2. 1-on-1 Direct Chats listener for all chats involving currentUser
    const dmsQuery = query(
        collection(db, 'directChats'),
        where('participants', 'array-contains', user.uid)
    );
    liveDirectChatsUnsub = onSnapshot(dmsQuery, snapshot => {
        const prevUpdated = new Map();
        liveDirectChats.forEach((v, k) => prevUpdated.set(k, v.updatedAtMs));

        const nextMap = new Map();
        snapshot.docs.forEach(d => {
            const data = d.data() || {};
            const participants = Array.isArray(data.participants) ? data.participants : [];
            const otherUid = participants.find(id => id !== user.uid) || '';
            if (!otherUid) return;
            const entry = {
                chatId: d.id,
                participants,
                otherUid,
                lastSenderUid: data.lastSenderUid || '',
                lastSenderUsername: data.lastSenderUsername || 'Director',
                lastMessage: data.lastMessage || '',
                updatedAtMs: timestampToMs(data.updatedAt) || Date.now()
            };
            nextMap.set(d.id, entry);
        });
        liveDirectChats = nextMap;

        // If user currently has a DM thread open whose doc was just created, attach its messages listener!
        if (liveActiveDmChatId && liveDirectChats.has(liveActiveDmChatId) && !liveActiveDmUnsub) {
            attachDirectChatMessagesListener(liveActiveDmChatId);
        }

        if (hasHydratedDirectChats) {
            nextMap.forEach((entry, chatId) => {
                const oldTs = prevUpdated.get(chatId) || 0;
                if (entry.updatedAtMs > oldTs && entry.lastSenderUid && entry.lastSenderUid !== user.uid) {
                    if (!findCachedPlayerByUid(entry.otherUid)) {
                        fetchPlayersList().catch(() => {});
                    }
                    if (typeof window.onLiveStatChatIncoming === 'function') {
                        window.onLiveStatChatIncoming({
                            threadId: `live_dm_${entry.otherUid}`,
                            senderName: entry.lastSenderUsername,
                            badge: 'Director DM',
                            preview: entry.lastMessage,
                            avatarHtml: `<div class="personnel-role-sprite" aria-hidden="true">${getAvatarSvgForUid(entry.otherUid, `${entry.lastSenderUsername} avatar`)}</div>`
                        });
                    }
                }
            });
        }
        hasHydratedDirectChats = true;
        if (typeof window.onLiveStatChatUpdated === 'function') {
            window.onLiveStatChatUpdated();
        }
    }, err => {
        console.warn('Direct chats listener error:', err);
    });
}
function markLiveChatRead(threadId) {
    if (!currentUser || !threadId) return;
    if (threadId === 'live_lounge') {
        const latest = liveLoungeMessages.length ? liveLoungeMessages[liveLoungeMessages.length - 1].createdAtMs : Date.now();
        liveChatReadMap.live_lounge = Math.max(Date.now(), latest);
    } else if (threadId.startsWith('live_dm_')) {
        const otherUid = threadId.slice('live_dm_'.length);
        const chatId = makeDmChatId(currentUser.uid, otherUid);
        const entry = liveDirectChats.get(chatId);
        liveChatReadMap[chatId] = Math.max(Date.now(), entry?.updatedAtMs || 0);
    }
    saveLiveChatReadMap();
}
function isLiveThreadUnread(threadId) {
    if (!currentUser || !threadId) return false;
    if (threadId === 'live_lounge') {
        const latest = liveLoungeMessages.length ? liveLoungeMessages[liveLoungeMessages.length - 1] : null;
        if (!latest || latest.senderUid === currentUser.uid) return false;
        const lastRead = Number(liveChatReadMap.live_lounge) || 0;
        return latest.createdAtMs > lastRead;
    }
    if (threadId.startsWith('live_dm_')) {
        const otherUid = threadId.slice('live_dm_'.length);
        const chatId = makeDmChatId(currentUser.uid, otherUid);
        const entry = liveDirectChats.get(chatId);
        if (!entry || entry.lastSenderUid === currentUser.uid) return false;
        const lastRead = Number(liveChatReadMap[chatId]) || 0;
        return entry.updatedAtMs > lastRead;
    }
    return false;
}
async function sendLoungeMessage(rawText) {
    if (!currentUser) throw new Error('Sign in to send messages in Director Lounge.');
    const text = String(rawText || '').trim().slice(0, 500);
    if (!text) return false;
    if (!liveLoungeUnsub) startLiveChatListeners(currentUser);
    const senderUsername = getValidCurrentUsername();
    await addDoc(collection(db, 'loungeMessages'), {
        senderUid: currentUser.uid,
        senderUsername,
        text,
        createdAt: serverTimestamp()
    });
    markLiveChatRead('live_lounge');
    return true;
}
async function sendDirectMessage(otherUid, rawText) {
    if (!currentUser) throw new Error('Sign in to message other Directors.');
    if (!otherUid || otherUid === currentUser.uid) return false;
    const text = String(rawText || '').trim().slice(0, 500);
    if (!text) return false;
    if (!liveDirectChatsUnsub) startLiveChatListeners(currentUser);
    const senderUsername = getValidCurrentUsername();
    const participants = [currentUser.uid, otherUid].sort();
    const chatId = participants.join('__');
    const lastMessage = text.slice(0, 140);
    const chatRef = doc(db, 'directChats', chatId);

    if (liveDirectChats.has(chatId)) {
        await updateDoc(chatRef, {
            lastSenderUid: currentUser.uid,
            lastSenderUsername: senderUsername,
            lastMessage,
            updatedAt: serverTimestamp()
        });
    } else {
        await setDoc(chatRef, {
            participants,
            lastSenderUid: currentUser.uid,
            lastSenderUsername: senderUsername,
            lastMessage,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });
    }
    await addDoc(collection(db, 'directChats', chatId, 'messages'), {
        senderUid: currentUser.uid,
        senderUsername,
        text,
        createdAt: serverTimestamp()
    });
    attachDirectChatMessagesListener(chatId, true);
    markLiveChatRead(`live_dm_${otherUid}`);
    return true;
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function loadLocalAchievements() {
    try {
        const raw = localStorage.getItem(LOCAL_ACHIEVEMENTS_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
        return {};
    }
}

function saveLocalAchievements() {
    try {
        localStorage.setItem(LOCAL_ACHIEVEMENTS_KEY, JSON.stringify(unlockedAchievements));
    } catch (error) {
        console.warn('Could not save local achievements cache:', error);
    }
}

function loadLocalAvatar() {
    try {
        const raw = localStorage.getItem(LOCAL_AVATAR_KEY);
        if (!raw) return sanitizeAvatar(DEFAULT_AVATAR);
        return sanitizeAvatar(JSON.parse(raw));
    } catch {
        return sanitizeAvatar(DEFAULT_AVATAR);
    }
}

function saveLocalAvatar(avatar) {
    try {
        localStorage.setItem(LOCAL_AVATAR_KEY, JSON.stringify(sanitizeAvatar(avatar)));
    } catch (error) {
        console.warn('Could not save local avatar cache:', error);
    }
}

function usernameToSyntheticEmail(username) {
    return `${username.trim().toLowerCase()}@${USERNAME_EMAIL_DOMAIN}`;
}

function deriveUsernameFromUser(user) {
    if (user?.displayName && USERNAME_PATTERN.test(user.displayName)) return user.displayName;
    if (user?.email && user.email.includes('@')) return user.email.split('@')[0];
    return 'Director';
}

function clampInt(value, min, max) {
    const n = Math.floor(Number(value));
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
}

function clampNumber(value, min, max) {
    const n = Number(value);
    if (!Number.isFinite(n)) return 0;
    return Math.min(max, Math.max(min, Math.round(n * 100) / 100));
}

function evaluateAchievements(snapshot, { showToasts = true } = {}) {
    if (!snapshot || typeof snapshot !== 'object') return [];
    const newlyUnlocked = [];
    const nowIso = new Date().toISOString();
    const day = clampInt(snapshot.currentDay || 1, 1, 100000);

    for (const achievement of ACHIEVEMENT_CATALOG) {
        if (unlockedAchievements[achievement.id]) continue;
        try {
            if (achievement.check(snapshot)) {
                unlockedAchievements[achievement.id] = {
                    unlockedAt: nowIso,
                    unlockedDay: day
                };
                newlyUnlocked.push(achievement);
            }
        } catch (err) {
            console.warn(`Achievement check failed for ${achievement.id}:`, err);
        }
    }

    if (newlyUnlocked.length > 0) {
        saveLocalAchievements();
        if (showToasts) {
            newlyUnlocked.forEach((ach, index) => {
                setTimeout(() => showAchievementToast(ach), index * 350);
            });
        }
    }

    return newlyUnlocked;
}

function computePlayerMetrics(snapshot, achievementsMap) {
    const validIds = new Set(ACHIEVEMENT_CATALOG.map(a => a.id));
    const sanitizedAchievements = {};
    let achievementPoints = 0;

    for (const ach of ACHIEVEMENT_CATALOG) {
        const entry = achievementsMap?.[ach.id];
        if (entry && validIds.has(ach.id)) {
            sanitizedAchievements[ach.id] = {
                unlockedAt: typeof entry.unlockedAt === 'string' ? entry.unlockedAt : new Date().toISOString(),
                unlockedDay: clampInt(entry.unlockedDay || 1, 1, 100000)
            };
            achievementPoints += ach.points;
        }
    }

    const achievementsCount = Object.keys(sanitizedAchievements).length;
    const completedModules = Array.isArray(snapshot?.quizState?.completedModules)
        ? snapshot.quizState.completedModules
        : [];
    const rawQuizPossible = completedModules.reduce((sum, item) => sum + Math.max(0, Math.floor(Number(item.possible) || 0)), 0);
    const rawQuizScore = completedModules.reduce((sum, item) => sum + Math.max(0, Math.floor(Number(item.score) || 0)), 0);
    const quizPossible = clampInt(rawQuizPossible, 0, 1000);
    const quizScore = clampInt(Math.min(rawQuizScore, quizPossible), 0, 1000);

    const cert = snapshot?.complianceState?.certificate || null;
    const goldCertificate = Boolean(cert && cert.grade === 'gold');
    const capAccredited = Boolean(goldCertificate && snapshot?.complianceState?.agency === 'CAP');
    let certificateLabel = 'None';
    if (capAccredited) certificateLabel = 'CAP Accredited';
    else if (goldCertificate) certificateLabel = 'CMS Compliance';
    else if (cert?.grade === 'waiver') certificateLabel = 'CLIA Waiver';
    else if (cert?.grade === 'ppm') certificateLabel = 'CLIA PPM';
    else if (cert) certificateLabel = 'CLIA Registration';

    const currentDay = clampInt(snapshot?.currentDay || 1, 1, 100000);
    const currentBudget = clampNumber(snapshot?.currentBudget ?? 18000, -100000000, 1000000000);
    const owned = Array.isArray(snapshot?.ownedInstruments) ? snapshot.ownedInstruments : [];
    const instrumentsOnline = clampInt(owned.filter(i => i.status === 'Online').length, 0, 200);
    const instrumentsVerified = clampInt(
        owned.filter(i => i.verification === 'Verified' || i.verification === 'Complete' || i.verification === 'Waived' || i.status === 'Online').length,
        0,
        200
    );
    const staffCount = clampInt(Array.isArray(snapshot?.personnel) ? snapshot.personnel.length : 0, 0, 200);

    // Transparent Total Score Formula
    const quizBonus = quizScore * 25 + (completedModules.length >= 3 && quizPossible > 0 && quizScore === quizPossible ? 100 : 0);
    const complianceBonus = capAccredited ? 300 : goldCertificate ? 150 : cert ? 50 : 0;
    const operationsBonus =
        Math.min(instrumentsOnline, 10) * 100 +
        Math.min(currentDay, 365) * 2 +
        Math.min(50, Math.max(0, Math.floor((currentBudget - 18000) / 10000))) * 10;

    const totalScore = clampInt(achievementPoints + quizBonus + complianceBonus + operationsBonus, 0, 10000000);

    return {
        totalScore,
        achievementPoints: clampInt(achievementPoints, 0, 100000),
        achievementsCount: clampInt(achievementsCount, 0, 100),
        quizScore,
        quizPossible,
        capAccredited,
        goldCertificate,
        certificateLabel,
        currentDay,
        currentBudget,
        instrumentsOnline,
        instrumentsVerified,
        staffCount,
        achievements: sanitizedAchievements
    };
}

function showAchievementToast(achievement) {
    const stack = document.getElementById('achievement-toast-stack');
    if (!stack) return;
    const toast = document.createElement('div');
    toast.className = 'achievement-toast';
    toast.innerHTML = `
        <div class="achievement-toast-icon">${achievement.icon}</div>
        <div class="achievement-toast-body">
            <span class="achievement-toast-kicker">Achievement Unlocked · +${achievement.points} pts</span>
            <strong>${escapeHtml(achievement.title)}</strong>
            <small>${escapeHtml(achievement.description)}</small>
        </div>
    `;
    stack.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('visible'));
    setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 350);
    }, 4800);
}

function updateSaveStatusText(message) {
    const el = document.getElementById('save-status');
    if (el) el.textContent = message;
}

function renderAccountPanel() {
    const panel = document.getElementById('account-panel');
    if (!panel) return;
    const snapshot = typeof window.getGameSaveSnapshot === 'function' ? window.getGameSaveSnapshot() : null;
    const metrics = computePlayerMetrics(snapshot, unlockedAchievements);

    if (currentUser) {
        const username = currentProfile?.username || deriveUsernameFromUser(currentUser);
        const avatarMarkup = renderAvatarSvg(currentAvatar, {
            size: 50,
            className: 'pixel-avatar-svg',
            label: `${username} avatar`
        });
        panel.innerHTML = `
            <div class="account-card signed-in">
                <div class="account-card-top">
                    <button type="button" class="account-avatar-btn" title="Customize 16-bit Avatar" onclick="window.labCloud.openAvatarModal(false)">
                        ${avatarMarkup}
                        <span class="account-avatar-edit-badge">✎</span>
                    </button>
                    <div class="account-meta">
                        <span class="account-eyebrow">Signed In · Cloud Sync</span>
                        <strong class="account-username">${escapeHtml(username)}</strong>
                    </div>
                </div>
                <div class="account-stats-row">
                    <span>Score <strong>${metrics.totalScore.toLocaleString()}</strong></span>
                    <span>Badges <strong>${metrics.achievementsCount}/${ACHIEVEMENT_CATALOG.length}</strong></span>
                </div>
                <div class="account-actions">
                    <button type="button" class="account-btn-secondary" onclick="window.labCloud.openAvatarModal(false)">Avatar</button>
                    <button type="button" class="account-btn-secondary" onclick="window.labCloud.syncNow()">Sync</button>
                    <button type="button" class="account-btn-danger" onclick="window.labCloud.signOutUser()">Log Out</button>
                </div>
            </div>
        `;
    } else {
        const guestAvatarMarkup = renderAvatarSvg(currentAvatar, {
            size: 50,
            className: 'pixel-avatar-svg',
            label: 'Guest director avatar'
        });
        panel.innerHTML = `
            <div class="account-card guest">
                <div class="account-card-top">
                    <button type="button" class="account-avatar-btn" title="Preview 16-bit Avatar" onclick="window.labCloud.openAvatarModal(false)">
                        ${guestAvatarMarkup}
                        <span class="account-avatar-edit-badge">✎</span>
                    </button>
                    <div class="account-meta">
                        <span class="account-eyebrow">Guest Mode</span>
                        <strong class="account-username">Not signed in</strong>
                    </div>
                </div>
                <p class="account-guest-note">Sign up to customize your 16-bit director avatar, save across devices, and join the scoreboard.</p>
                <div class="account-actions">
                    <button type="button" class="account-btn-primary" onclick="window.labCloud.openAuthModal('login')">Log In</button>
                    <button type="button" class="account-btn-secondary" onclick="window.labCloud.openAuthModal('register')">Sign Up</button>
                </div>
            </div>
        `;
    }
}

async function syncToCloud(snapshot) {
    if (!currentUser || !snapshot || isApplyingCloudSave) return false;
    const uid = currentUser.uid;
    const username = currentProfile?.username || deriveUsernameFromUser(currentUser);
    const metrics = computePlayerMetrics(snapshot, unlockedAchievements);

    let snapshotJson = JSON.stringify(snapshot);
    if (snapshotJson.length > 395000) {
        const trimmed = { ...snapshot, analyzerResults: null, analyzerFlags: [] };
        snapshotJson = JSON.stringify(trimmed);
    }

    try {
        const saveRef = doc(db, 'saves', uid);
        await setDoc(saveRef, {
            uid,
            version: 1,
            snapshotJson,
            updatedAt: serverTimestamp()
        });

        const playerRef = doc(db, 'players', uid);
        const avatarPayload = sanitizeAvatar(currentAvatar);
        if (currentProfile && currentProfile._existsInCloud) {
            await updateDoc(playerRef, {
                ...metrics,
                avatar: avatarPayload,
                updatedAt: serverTimestamp()
            });
        } else {
            await setDoc(playerRef, {
                uid,
                username,
                usernameLower: username.toLowerCase(),
                ...metrics,
                avatar: avatarPayload,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
            currentProfile = {
                uid,
                username,
                usernameLower: username.toLowerCase(),
                ...metrics,
                avatar: avatarPayload,
                _existsInCloud: true
            };
        }

        currentProfile = { ...currentProfile, ...metrics, avatar: avatarPayload, _existsInCloud: true };
        renderAccountPanel();
        updateSaveStatusText(`Synced to cloud (${username}) • ${new Date().toLocaleTimeString()}`);
        return true;
    } catch (error) {
        console.error('Cloud sync failed:', error);
        updateSaveStatusText('Saved locally • Cloud sync will retry shortly');
        return false;
    }
}

function scheduleCloudSync(snapshot, immediate = false) {
    if (!currentUser || isApplyingCloudSave) return;
    if (cloudSyncTimer !== null) {
        clearTimeout(cloudSyncTimer);
        cloudSyncTimer = null;
    }
    if (immediate) {
        syncToCloud(snapshot);
        return;
    }
    cloudSyncTimer = setTimeout(() => {
        cloudSyncTimer = null;
        const latest = typeof window.getGameSaveSnapshot === 'function' ? window.getGameSaveSnapshot() : snapshot;
        syncToCloud(latest);
    }, 2200);
}

async function hydrateUserFromCloud(user, { preferLocalSnapshot = false } = {}) {
    const uid = user.uid;
    const fallbackUsername = deriveUsernameFromUser(user);
    const playerRef = doc(db, 'players', uid);
    const saveRef = doc(db, 'saves', uid);

    let cloudPlayer = null;
    let cloudSave = null;

    try {
        const [playerSnap, saveSnap] = await Promise.all([getDoc(playerRef), getDoc(saveRef)]);
        if (playerSnap.exists()) cloudPlayer = playerSnap.data();
        if (saveSnap.exists()) cloudSave = saveSnap.data();
    } catch (error) {
        console.error('Failed loading cloud profile/save:', error);
    }

    const username = cloudPlayer?.username || fallbackUsername;
    if (cloudPlayer?.avatar) {
        currentAvatar = sanitizeAvatar(cloudPlayer.avatar);
        saveLocalAvatar(currentAvatar);
    }
    currentProfile = {
        ...(cloudPlayer || {}),
        uid,
        username,
        usernameLower: username.toLowerCase(),
        avatar: sanitizeAvatar(currentAvatar),
        _existsInCloud: Boolean(cloudPlayer)
    };

    // Merge lifetime achievements (keep earliest timestamp for each badge)
    const mergedAchievements = { ...(cloudPlayer?.achievements || {}) };
    if (preferLocalSnapshot) {
        for (const [id, entry] of Object.entries(unlockedAchievements)) {
            if (!mergedAchievements[id]) mergedAchievements[id] = entry;
        }
    }
    unlockedAchievements = mergedAchievements;
    saveLocalAchievements();

    if (!preferLocalSnapshot && cloudSave?.snapshotJson) {
        try {
            const parsed = JSON.parse(cloudSave.snapshotJson);
            isApplyingCloudSave = true;
            if (typeof window.loadSimulatorFromSnapshot === 'function') {
                window.loadSimulatorFromSnapshot(parsed);
            }
            isApplyingCloudSave = false;
            evaluateAchievements(parsed, { showToasts: false });
            updateSaveStatusText(`Cloud save loaded for ${username}`);
        } catch (error) {
            isApplyingCloudSave = false;
            console.error('Failed to apply cloud save snapshot:', error);
        }
    } else if (!preferLocalSnapshot && !cloudSave && typeof window.resetSimulatorStateInMemory === 'function' && cloudPlayer) {
        isApplyingCloudSave = true;
        window.resetSimulatorStateInMemory();
        isApplyingCloudSave = false;
    }

    const activeSnapshot = typeof window.getGameSaveSnapshot === 'function' ? window.getGameSaveSnapshot() : null;
    if (activeSnapshot) {
        evaluateAchievements(activeSnapshot, { showToasts: false });
        await syncToCloud(activeSnapshot);
    }
    renderAccountPanel();
}

/* --- AUTH MODAL --- */
function clearAuthFieldHighlights() {
    ['auth-username', 'auth-password', 'auth-confirm-password'].forEach(id => {
        document.getElementById(id)?.classList.remove('input-invalid');
    });
}

function setAuthError(message, invalidFieldId = null) {
    clearAuthFieldHighlights();
    const errEl = document.getElementById('auth-error');
    if (errEl) {
        errEl.textContent = message || '';
        errEl.hidden = !message;
    }
    if (invalidFieldId) {
        const field = document.getElementById(invalidFieldId);
        if (field) {
            field.classList.add('input-invalid');
            field.focus();
        }
    }
}

function setAuthMode(mode) {
    authModalMode = mode === 'register' ? 'register' : 'login';
    const isReg = authModalMode === 'register';
    document.getElementById('auth-tab-login')?.classList.toggle('active', !isReg);
    document.getElementById('auth-tab-register')?.classList.toggle('active', isReg);
    const confirmWrap = document.getElementById('auth-confirm-wrap');
    if (confirmWrap) confirmWrap.hidden = !isReg;
    const submitBtn = document.getElementById('auth-submit-btn');
    if (submitBtn) submitBtn.textContent = isReg ? 'Create Account' : 'Log In';
    const hint = document.getElementById('auth-mode-hint');
    if (hint) {
        hint.textContent = isReg
            ? 'Choose a unique username (3–24 letters, numbers, _ or -) and a password (6+ characters). No email is required, so please remember your password.'
            : 'Enter your username and password to load your cloud lab save and sync your scoreboard ranking.';
    }
    setAuthError('');
}

function openAuthModal(mode = 'login') {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    setAuthMode(mode);
    const form = document.getElementById('auth-form');
    if (form) form.reset();
    modal.style.display = 'flex';
    setTimeout(() => document.getElementById('auth-username')?.focus(), 0);
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.style.display = 'none';
    setAuthError('');
}

function mapFirebaseAuthError(error, isRegister) {
    const code = error?.code || '';
    if (code === 'auth/email-already-in-use') return 'That username is already taken. Please pick another username.';
    if (code === 'auth/weak-password') return 'Password must be at least 6 characters long.';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        return 'Invalid username or password.';
    }
    if (code === 'auth/too-many-requests') return 'Too many login attempts. Please wait a minute and try again.';
    if (code === 'auth/network-request-failed') return 'Network error. Please check your internet connection and try again.';
    return isRegister ? 'Could not create account. Please try again.' : 'Could not sign in. Please try again.';
}

async function handleAuthSubmit(event) {
    event.preventDefault();
    if (isAuthFlowBusy) return;

    const usernameRaw = document.getElementById('auth-username')?.value?.trim() || '';
    const password = document.getElementById('auth-password')?.value || '';
    const confirmPassword = document.getElementById('auth-confirm-password')?.value || '';
    const isReg = authModalMode === 'register';

    if (usernameRaw.length < 3 || usernameRaw.length > 24) {
        setAuthError('Check your Username (not your password): it must be 3–24 characters long.', 'auth-username');
        return;
    }
    if (/\s/.test(usernameRaw)) {
        setAuthError('Check your Username (not your password): spaces are not allowed in usernames. Try using an underscore (_) or hyphen (-) instead.', 'auth-username');
        return;
    }
    if (!USERNAME_PATTERN.test(usernameRaw)) {
        setAuthError('Check your Username (not your password): only letters, numbers, underscores (_), and hyphens (-) are allowed (no periods, @, or special characters).', 'auth-username');
        return;
    }
    if (password.length < 6) {
        setAuthError('Password must be at least 6 characters.', 'auth-password');
        return;
    }
    if (isReg && password !== confirmPassword) {
        setAuthError('Passwords do not match.', 'auth-confirm-password');
        return;
    }

    const submitBtn = document.getElementById('auth-submit-btn');
    isAuthFlowBusy = true;
    setAuthError('');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = isReg ? 'Creating Account...' : 'Signing In...';
    }

    const syntheticEmail = usernameToSyntheticEmail(usernameRaw);

    try {
        if (isReg) {
            const cred = await createUserWithEmailAndPassword(auth, syntheticEmail, password);
            await updateProfile(cred.user, { displayName: usernameRaw });
            currentUser = cred.user;
            currentProfile = {
                uid: cred.user.uid,
                username: usernameRaw,
                usernameLower: usernameRaw.toLowerCase(),
                avatar: sanitizeAvatar(currentAvatar),
                _existsInCloud: false
            };
            await hydrateUserFromCloud(cred.user, { preferLocalSnapshot: true });
            closeAuthModal();
            openAvatarModal(true);
            return;
        } else {
            const cred = await signInWithEmailAndPassword(auth, syntheticEmail, password);
            currentUser = cred.user;
            await hydrateUserFromCloud(cred.user, { preferLocalSnapshot: false });
        }
        closeAuthModal();
    } catch (error) {
        console.error('Auth error:', error);
        setAuthError(mapFirebaseAuthError(error, isReg));
    } finally {
        isAuthFlowBusy = false;
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = isReg ? 'Create Account' : 'Log In';
        }
    }
}

async function signOutUser() {
    if (!currentUser) return;
    if (cloudSyncTimer !== null) {
        clearTimeout(cloudSyncTimer);
        cloudSyncTimer = null;
        const latest = typeof window.getGameSaveSnapshot === 'function' ? window.getGameSaveSnapshot() : null;
        if (latest) await syncToCloud(latest);
    }
    try {
        await signOut(auth);
        currentUser = null;
        currentProfile = null;
        renderAccountPanel();
        updateSaveStatusText('Signed out • Playing in Guest Mode (browser save only)');
    } catch (error) {
        console.error('Sign out failed:', error);
        alert('Could not sign out right now. Please try again.');
    }
}

/* --- SCOREBOARD MODAL --- */
async function fetchPlayersList() {
    const q = query(collection(db, 'players'), orderBy('totalScore', 'desc'), limit(100));
    const snap = await getDocs(q);
    cachedPlayers = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    return cachedPlayers;
}

function sortPlayers(players) {
    const { key, dir } = scoreboardSort;
    const mult = dir === 'asc' ? 1 : -1;
    return [...players].sort((a, b) => {
        if (key === 'username') {
            return mult * String(a.username || '').localeCompare(String(b.username || ''));
        }
        if (key === 'capAccredited') {
            const rank = p => (p.capAccredited ? 3 : p.goldCertificate ? 2 : p.certificateLabel !== 'None' ? 1 : 0);
            return mult * (rank(a) - rank(b)) || (Number(b.totalScore || 0) - Number(a.totalScore || 0));
        }
        const diff = (Number(a[key]) || 0) - (Number(b[key]) || 0);
        if (diff !== 0) return mult * diff;
        return (Number(b.totalScore) || 0) - (Number(a.totalScore) || 0);
    });
}

function renderScoreboardContent() {
    const body = document.getElementById('scoreboard-body');
    const summary = document.getElementById('scoreboard-summary');
    if (!body || !summary) return;

    const sorted = sortPlayers(cachedPlayers);
    const myRankIndex = currentUser ? sorted.findIndex(p => p.uid === currentUser.uid) : -1;
    const myEntry = myRankIndex >= 0 ? sorted[myRankIndex] : null;

    summary.innerHTML = `
        <div class="scoreboard-kpi">
            <span>Registered Directors</span>
            <strong>${sorted.length}</strong>
        </div>
        <div class="scoreboard-kpi">
            <span>Your Rank</span>
            <strong>${myEntry ? `#${myRankIndex + 1}` : (currentUser ? 'Syncing...' : 'Guest')}</strong>
        </div>
        <div class="scoreboard-kpi">
            <span>Your Total Score</span>
            <strong>${myEntry ? Number(myEntry.totalScore || 0).toLocaleString() : '—'}</strong>
        </div>
        <div class="scoreboard-kpi">
            <span>CAP Accredited Labs</span>
            <strong>${sorted.filter(p => p.capAccredited).length}</strong>
        </div>
    `;

    // Update sort header indicators
    document.querySelectorAll('#scoreboard-modal th[data-sort]').forEach(th => {
        const col = th.getAttribute('data-sort');
        th.classList.toggle('sort-active', col === scoreboardSort.key);
        const arrow = th.querySelector('.sort-arrow');
        if (arrow) arrow.textContent = col === scoreboardSort.key ? (scoreboardSort.dir === 'asc' ? ' ▲' : ' ▼') : '';
    });

    if (!sorted.length) {
        body.innerHTML = '<tr><td colspan="8" class="board-empty-state">No players on the scoreboard yet. Create an account to claim #1!</td></tr>';
        return;
    }

    body.innerHTML = sorted.map((player, index) => {
        const rank = index + 1;
        const isMe = currentUser && player.uid === currentUser.uid;
        const rankBadge = rank === 1 ? '🥇 1' : rank === 2 ? '🥈 2' : rank === 3 ? '🥉 3' : `#${rank}`;
        const certClass = player.capAccredited ? 'cert-cap' : player.goldCertificate ? 'cert-cms' : player.certificateLabel && player.certificateLabel !== 'None' ? 'cert-reg' : 'cert-none';
        const quizText = player.quizPossible > 0 ? `${player.quizScore}/${player.quizPossible}` : '—';
        const budgetText = `$${Math.round(Number(player.currentBudget) || 0).toLocaleString()}`;
        const avatarSvg = renderAvatarSvg(player.avatar, {
            size: 34,
            className: 'pixel-avatar-svg scoreboard-avatar-svg',
            label: `${player.username || 'Director'} avatar`
        });

        return `
            <tr class="${isMe ? 'scoreboard-row-me' : ''}">
                <td class="rank-cell">${rankBadge}</td>
                <td>
                    <div class="scoreboard-player-cell">
                        <button type="button" class="player-link-btn" onclick="window.labCloud.inspectPlayerAchievements('${escapeHtml(player.uid)}')">
                            <span class="scoreboard-avatar-frame">${avatarSvg}</span>
                            <span>${escapeHtml(player.username || 'Director')}${isMe ? ' <span class="you-pill">You</span>' : ''}</span>
                        </button>
                        ${!isMe && currentUser ? `<button type="button" class="scoreboard-dm-btn" onclick="window.labCloud.messagePlayerFromScoreboard('${escapeHtml(player.uid)}')" title="Message ${escapeHtml(player.username || 'Director')} in LabTeams">Chat</button>` : ''}
                    </div>
                </td>
                <td class="score-cell"><strong>${Number(player.totalScore || 0).toLocaleString()}</strong></td>
                <td>${Number(player.achievementsCount || 0)} / ${ACHIEVEMENT_CATALOG.length}</td>
                <td>${quizText}</td>
                <td><span class="board-cert-pill ${certClass}">${escapeHtml(player.certificateLabel || 'None')}</span></td>
                <td>Day ${Number(player.currentDay || 1)}</td>
                <td>${budgetText}</td>
            </tr>
        `;
    }).join('');
}

async function openScoreboardModal() {
    const modal = document.getElementById('scoreboard-modal');
    const body = document.getElementById('scoreboard-body');
    if (!modal || !body) return;
    modal.style.display = 'flex';
    body.innerHTML = '<tr><td colspan="8" class="board-empty-state">Loading scoreboard...</td></tr>';

    if (currentUser && typeof window.getGameSaveSnapshot === 'function') {
        await syncToCloud(window.getGameSaveSnapshot());
    }
    try {
        await fetchPlayersList();
        renderScoreboardContent();
    } catch (error) {
        console.error('Failed to load scoreboard:', error);
        body.innerHTML = '<tr><td colspan="8" class="board-empty-state">Could not load scoreboard right now. Please try again.</td></tr>';
    }
}

function closeScoreboardModal() {
    const modal = document.getElementById('scoreboard-modal');
    if (modal) modal.style.display = 'none';
}

function sortScoreboardBy(key) {
    if (scoreboardSort.key === key) {
        scoreboardSort.dir = scoreboardSort.dir === 'desc' ? 'asc' : 'desc';
    } else {
        scoreboardSort.key = key;
        scoreboardSort.dir = key === 'username' ? 'asc' : 'desc';
    }
    renderScoreboardContent();
}

/* --- ACHIEVEMENTS BOARD MODAL --- */
function formatUnlockDate(iso) {
    if (!iso) return '';
    try {
        return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
        return '';
    }
}

function renderAchievementsModal() {
    const container = document.getElementById('achievements-content');
    if (!container) return;

    document.getElementById('achievements-mine-tab')?.classList.toggle('active', activeAchievementsTab === 'mine');
    document.getElementById('achievements-community-tab')?.classList.toggle('active', activeAchievementsTab === 'community');

    const totalPlayers = cachedPlayers.length;
    const unlockCounts = {};
    for (const p of cachedPlayers) {
        for (const id of Object.keys(p.achievements || {})) {
            unlockCounts[id] = (unlockCounts[id] || 0) + 1;
        }
    }

    if (activeAchievementsTab === 'community') {
        const sorted = [...cachedPlayers].sort((a, b) =>
            (Number(b.achievementsCount) || 0) - (Number(a.achievementsCount) || 0) ||
            (Number(b.totalScore) || 0) - (Number(a.totalScore) || 0)
        );
        if (!sorted.length) {
            container.innerHTML = '<p class="board-empty-state">No registered players yet. Create an account to start unlocking achievements!</p>';
            return;
        }

        const selected = sorted.find(p => p.uid === selectedShowcaseUid) || sorted[0];
        selectedShowcaseUid = selected.uid;
        const selectedAch = selected.achievements || {};
        const earnedCards = ACHIEVEMENT_CATALOG.filter(a => Boolean(selectedAch[a.id]));
        const lockedCards = ACHIEVEMENT_CATALOG.filter(a => !selectedAch[a.id]);

        container.innerHTML = `
            <div class="community-board-layout">
                <aside class="community-player-list">
                    <div class="community-list-header">Select Player (${sorted.length})</div>
                    ${sorted.map(player => {
                        const isSelected = player.uid === selected.uid;
                        const isMe = currentUser && player.uid === currentUser.uid;
                        const thumb = renderAvatarSvg(player.avatar, {
                            size: 34,
                            className: 'pixel-avatar-svg',
                            label: `${player.username || 'Director'} avatar`
                        });
                        return `
                            <button type="button" class="community-player-item ${isSelected ? 'active' : ''}" onclick="window.labCloud.selectCommunityPlayer('${escapeHtml(player.uid)}')">
                                <span class="community-player-identity">
                                    <span class="scoreboard-avatar-frame">${thumb}</span>
                                    <span>
                                        <strong>${escapeHtml(player.username || 'Director')}${isMe ? ' (You)' : ''}</strong>
                                        <small>${Number(player.totalScore || 0).toLocaleString()} pts · ${escapeHtml(player.certificateLabel || 'None')}</small>
                                    </span>
                                </span>
                                <span class="community-badge-count">${Number(player.achievementsCount || 0)}/${ACHIEVEMENT_CATALOG.length}</span>
                            </button>
                        `;
                    }).join('')}
                </aside>
                <div class="community-player-detail">
                    <div class="community-detail-banner">
                        <div class="community-detail-hero">
                            <span class="community-showcase-avatar">${renderAvatarSvg(selected.avatar, { size: 64, className: 'pixel-avatar-svg', label: `${selected.username || 'Director'} avatar` })}</span>
                            <div>
                                <span class="account-eyebrow">Player Achievements Showcase</span>
                                <h3>${escapeHtml(selected.username || 'Director')}</h3>
                                <p>Day ${Number(selected.currentDay || 1)} · ${escapeHtml(selected.certificateLabel || 'None')} · Total Score: <strong>${Number(selected.totalScore || 0).toLocaleString()}</strong></p>
                            </div>
                        </div>
                        <div class="community-detail-progress">
                            <strong>${earnedCards.length} / ${ACHIEVEMENT_CATALOG.length}</strong>
                            <span>${Math.round((earnedCards.length / ACHIEVEMENT_CATALOG.length) * 100)}% Complete</span>
                        </div>
                    </div>
                    <h4 class="achievements-section-title">Unlocked (${earnedCards.length})</h4>
                    ${earnedCards.length ? `
                        <div class="achievements-grid compact">
                            ${earnedCards.map(ach => {
                                const info = selectedAch[ach.id];
                                return `
                                    <article class="achievement-card unlocked">
                                        <div class="achievement-card-icon">${ach.icon}</div>
                                        <div class="achievement-card-body">
                                            <div class="achievement-card-top">
                                                <strong>${escapeHtml(ach.title)}</strong>
                                                <span class="achievement-pts">+${ach.points}</span>
                                            </div>
                                            <p>${escapeHtml(ach.description)}</p>
                                            <small class="achievement-unlock-meta">Unlocked Day ${Number(info?.unlockedDay || 1)}${info?.unlockedAt ? ` · ${formatUnlockDate(info.unlockedAt)}` : ''}</small>
                                        </div>
                                    </article>
                                `;
                            }).join('')}
                        </div>
                    ` : '<p class="devtools-note">No achievements unlocked yet.</p>'}
                    ${lockedCards.length ? `
                        <h4 class="achievements-section-title">Remaining (${lockedCards.length})</h4>
                        <div class="achievements-grid compact">
                            ${lockedCards.map(ach => `
                                <article class="achievement-card locked">
                                    <div class="achievement-card-icon">🔒</div>
                                    <div class="achievement-card-body">
                                        <div class="achievement-card-top">
                                            <strong>${escapeHtml(ach.title)}</strong>
                                            <span class="achievement-pts">+${ach.points}</span>
                                        </div>
                                        <p>${escapeHtml(ach.description)}</p>
                                    </div>
                                </article>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
        return;
    }

    // "My Achievements" tab
    const categories = ['All', ...new Set(ACHIEVEMENT_CATALOG.map(a => a.category))];
    const filtered = activeCategoryFilter === 'All'
        ? ACHIEVEMENT_CATALOG
        : ACHIEVEMENT_CATALOG.filter(a => a.category === activeCategoryFilter);

    const unlockedCount = ACHIEVEMENT_CATALOG.filter(a => Boolean(unlockedAchievements[a.id])).length;
    const earnedPoints = ACHIEVEMENT_CATALOG.reduce((sum, a) => sum + (unlockedAchievements[a.id] ? a.points : 0), 0);
    const maxPoints = ACHIEVEMENT_CATALOG.reduce((sum, a) => sum + a.points, 0);
    const pct = Math.round((unlockedCount / ACHIEVEMENT_CATALOG.length) * 100);

    container.innerHTML = `
        <div class="achievements-progress-banner">
            <div class="achievements-progress-meta">
                <div>
                    <span class="account-eyebrow">${currentUser ? escapeHtml(currentProfile?.username || deriveUsernameFromUser(currentUser)) : 'Guest Progress'}</span>
                    <h3>${unlockedCount} of ${ACHIEVEMENT_CATALOG.length} Achievements Unlocked (${pct}%)</h3>
                </div>
                <div class="achievements-points-pill">${earnedPoints.toLocaleString()} / ${maxPoints.toLocaleString()} pts</div>
            </div>
            <div class="achievements-progress-bar"><div class="achievements-progress-fill" style="width:${pct}%"></div></div>
            ${!currentUser ? '<p class="devtools-note" style="margin-top:8px;">Sign in or create an account so your achievements appear on the Community Board.</p>' : ''}
        </div>
        <div class="achievements-filter-row">
            ${categories.map(cat => `<button type="button" class="achievements-filter-btn ${activeCategoryFilter === cat ? 'active' : ''}" onclick="window.labCloud.setAchievementFilter('${cat}')">${cat}</button>`).join('')}
        </div>
        <div class="achievements-grid">
            ${filtered.map(ach => {
                const entry = unlockedAchievements[ach.id];
                const isUnlocked = Boolean(entry);
                const rarityPct = totalPlayers > 0 ? Math.round(((unlockCounts[ach.id] || 0) / totalPlayers) * 100) : null;
                return `
                    <article class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
                        <div class="achievement-card-icon">${isUnlocked ? ach.icon : '🔒'}</div>
                        <div class="achievement-card-body">
                            <div class="achievement-card-top">
                                <strong>${escapeHtml(ach.title)}</strong>
                                <span class="achievement-pts">+${ach.points} pts</span>
                            </div>
                            <p>${escapeHtml(ach.description)}</p>
                            <div class="achievement-card-footer">
                                <span class="achievement-category-tag">${escapeHtml(ach.category)}</span>
                                <small class="achievement-unlock-meta">
                                    ${isUnlocked ? `✓ Day ${Number(entry.unlockedDay || 1)}${entry.unlockedAt ? ` · ${formatUnlockDate(entry.unlockedAt)}` : ''}` : 'Locked'}
                                    ${rarityPct !== null ? ` · ${rarityPct}% of players` : ''}
                                </small>
                            </div>
                        </div>
                    </article>
                `;
            }).join('')}
        </div>
    `;
}

async function openAchievementsModal(tab = 'mine', showcaseUid = null) {
    const modal = document.getElementById('achievements-modal');
    if (!modal) return;
    activeAchievementsTab = tab;
    if (showcaseUid) selectedShowcaseUid = showcaseUid;
    modal.style.display = 'flex';

    if (typeof window.getGameSaveSnapshot === 'function') {
        evaluateAchievements(window.getGameSaveSnapshot(), { showToasts: false });
    }
    renderAchievementsModal();

    try {
        if (currentUser && typeof window.getGameSaveSnapshot === 'function') {
            await syncToCloud(window.getGameSaveSnapshot());
        }
        await fetchPlayersList();
        renderAchievementsModal();
    } catch (error) {
        console.warn('Could not refresh community achievements:', error);
    }
}

function closeAchievementsModal() {
    const modal = document.getElementById('achievements-modal');
    if (modal) modal.style.display = 'none';
}

/* --- 16-BIT AVATAR CREATOR MODAL --- */
function renderAvatarSwatches(field, label) {
    const items = AVATAR_OPTIONS[field];
    return `
        <section class="avatar-control-group">
            <h4>${label}</h4>
            <div class="avatar-swatch-grid">
                ${items.map(opt => {
                    const active = draftAvatar[field] === opt.id;
                    return `
                        <button type="button" class="avatar-swatch-btn ${active ? 'active' : ''}" title="${escapeHtml(opt.label)}" onclick="window.labCloud.setAvatarOption('${field}', '${opt.id}')">
                            <span class="avatar-swatch-chip" style="background:${opt.base}; border-color:${opt.highlight};"></span>
                            <span>${escapeHtml(opt.label)}</span>
                        </button>
                    `;
                }).join('')}
            </div>
        </section>
    `;
}

function renderAvatarPills(field, label) {
    const items = AVATAR_OPTIONS[field];
    return `
        <section class="avatar-control-group">
            <h4>${label}</h4>
            <div class="avatar-pill-grid">
                ${items.map(opt => {
                    const active = draftAvatar[field] === opt.id;
                    const isOutrageous = field === 'hat' && opt.label.includes('★');
                    return `
                        <button type="button" class="avatar-pill-btn ${active ? 'active' : ''} ${isOutrageous ? 'outrageous' : ''}" onclick="window.labCloud.setAvatarOption('${field}', '${opt.id}')">
                            ${escapeHtml(opt.label)}
                        </button>
                    `;
                }).join('')}
            </div>
        </section>
    `;
}

function renderAvatarCreator() {
    const stage = document.getElementById('avatar-preview-stage');
    const nameEl = document.getElementById('avatar-preview-name');
    const body = document.getElementById('avatar-controls-body');
    if (!stage || !body) return;

    const username = currentUser ? (currentProfile?.username || deriveUsernameFromUser(currentUser)) : 'Guest Director';
    if (nameEl) nameEl.textContent = username;
    stage.innerHTML = renderAvatarSvg(draftAvatar, {
        size: 192,
        className: 'pixel-avatar-svg avatar-preview-svg',
        label: '16-bit director avatar preview'
    });

    ['base', 'hair', 'accessories', 'hats'].forEach(tab => {
        document.getElementById(`avatar-tab-${tab}`)?.classList.toggle('active', activeAvatarTab === tab);
    });

    if (activeAvatarTab === 'base') {
        body.innerHTML = [
            renderAvatarPills('gender', 'Gender Presentation'),
            renderAvatarSwatches('skin', 'Skin Color'),
            renderAvatarPills('headShape', 'Head Shape'),
            renderAvatarSwatches('shirtColor', 'Scrub / Accent Color')
        ].join('');
    } else if (activeAvatarTab === 'hair') {
        body.innerHTML = [
            renderAvatarPills('hairStyle', 'Hair Style'),
            renderAvatarSwatches('hairColor', 'Hair Color')
        ].join('');
    } else if (activeAvatarTab === 'accessories') {
        body.innerHTML = [
            renderAvatarPills('glasses', 'Glasses & Eyewear'),
            renderAvatarPills('beard', 'Beards & Facial Hair'),
            renderAvatarPills('earrings', 'Earrings')
        ].join('');
    } else {
        body.innerHTML = `
            <p class="devtools-note" style="margin-bottom:10px;">Mix classic lab headwear with outrageous hats (marked ★)!</p>
            ${renderAvatarPills('hat', 'Hats & Headgear')}
        `;
    }
}

function openAvatarModal(isFirstSetup = false) {
    const modal = document.getElementById('avatar-modal');
    if (!modal) return;
    avatarModalFirstSetup = Boolean(isFirstSetup);
    draftAvatar = sanitizeAvatar(currentAvatar);
    activeAvatarTab = 'base';

    const titleEl = document.getElementById('avatar-modal-title');
    const subEl = document.getElementById('avatar-modal-subtitle');
    const cancelBtn = document.getElementById('avatar-cancel-btn');
    const saveBtn = document.getElementById('avatar-save-btn');
    if (titleEl) titleEl.textContent = avatarModalFirstSetup ? 'Welcome! Customize Your 16-Bit Avatar' : '16-Bit Director Avatar';
    if (subEl) {
        subEl.textContent = avatarModalFirstSetup
            ? 'Design your pixel-art lab director portrait! Your avatar appears in the top-right corner and on the public scoreboard.'
            : 'Customize your pixel-art laboratory director portrait for the header and scoreboard.';
    }
    if (cancelBtn) cancelBtn.textContent = avatarModalFirstSetup ? 'Skip for Now' : 'Cancel';
    if (saveBtn) saveBtn.textContent = avatarModalFirstSetup ? 'Save & Enter Lab' : 'Save Avatar';

    renderAvatarCreator();
    modal.style.display = 'flex';
}

function closeAvatarModal() {
    const modal = document.getElementById('avatar-modal');
    if (modal) modal.style.display = 'none';
}

function switchAvatarTab(tab) {
    activeAvatarTab = ['base', 'hair', 'accessories', 'hats'].includes(tab) ? tab : 'base';
    renderAvatarCreator();
}

function setAvatarOption(field, value) {
    draftAvatar = sanitizeAvatar({ ...draftAvatar, [field]: value });
    renderAvatarCreator();
}

function randomizeAvatarDraft() {
    draftAvatar = randomAvatar();
    renderAvatarCreator();
}

async function saveAvatarSelection() {
    const saveBtn = document.getElementById('avatar-save-btn');
    currentAvatar = sanitizeAvatar(draftAvatar);
    saveLocalAvatar(currentAvatar);
    renderAccountPanel();
    if (typeof window.refreshPersonnelViews === 'function') {
        window.refreshPersonnelViews();
    }

    if (currentUser && typeof window.getGameSaveSnapshot === 'function') {
        if (saveBtn) {
            saveBtn.disabled = true;
            saveBtn.textContent = 'Saving...';
        }
        try {
            await syncToCloud(window.getGameSaveSnapshot());
        } finally {
            if (saveBtn) {
                saveBtn.disabled = false;
                saveBtn.textContent = avatarModalFirstSetup ? 'Save & Enter Lab' : 'Save Avatar';
            }
        }
    }
    closeAvatarModal();
}

/* --- PUBLIC BRIDGE FOR app.js --- */
window.labCloud = {
    ACHIEVEMENT_CATALOG,
    openAuthModal,
    closeAuthModal,
    setAuthMode,
    handleAuthSubmit,
    signOutUser,
    openAvatarModal,
    closeAvatarModal,
    switchAvatarTab,
    setAvatarOption,
    randomizeAvatar: randomizeAvatarDraft,
    saveAvatarSelection,
    getDirectorAvatarSvg: (className = 'pixel-avatar-svg') => renderAvatarSvg(currentAvatar, {
        className,
        label: 'Medical Director avatar'
    }),
    renderStaffAvatarSvg: (avatarConfig, className = 'pixel-avatar-svg', label = 'Staff avatar') => renderAvatarSvg(sanitizeAvatar(avatarConfig), {
        className,
        label
    }),
    getLiveChatState: () => {
        const uid = currentUser?.uid || null;
        const otherPlayers = cachedPlayers
            .filter(p => p.uid && p.uid !== uid)
            .map(p => {
                const chatId = uid ? makeDmChatId(uid, p.uid) : null;
                const dmMeta = chatId ? liveDirectChats.get(chatId) : null;
                return {
                    uid: p.uid,
                    username: p.username || 'Director',
                    currentDay: Number(p.currentDay || 1),
                    totalScore: Number(p.totalScore || 0),
                    certificateLabel: p.certificateLabel || 'None',
                    avatarSvg: renderAvatarSvg(p.avatar || DEFAULT_AVATAR, { className: 'pixel-avatar-svg', label: `${p.username || 'Director'} avatar` }),
                    chatId,
                    lastMessage: dmMeta?.lastMessage || '',
                    updatedAtMs: dmMeta?.updatedAtMs || 0,
                    unread: isLiveThreadUnread(`live_dm_${p.uid}`)
                };
            });
        // Also include anyone who DMed us even if not yet in cachedPlayers
        if (uid) {
            liveDirectChats.forEach(entry => {
                if (!otherPlayers.some(p => p.uid === entry.otherUid)) {
                    otherPlayers.push({
                        uid: entry.otherUid,
                        username: entry.lastSenderUsername || 'Director',
                        currentDay: 1,
                        totalScore: 0,
                        certificateLabel: 'Director',
                        avatarSvg: getAvatarSvgForUid(entry.otherUid),
                        chatId: entry.chatId,
                        lastMessage: entry.lastMessage || '',
                        updatedAtMs: entry.updatedAtMs || 0,
                        unread: isLiveThreadUnread(`live_dm_${entry.otherUid}`)
                    });
                }
            });
        }
        const dmMessagesObj = {};
        liveDmMessagesByChatId.forEach((msgs, chatId) => {
            dmMessagesObj[chatId] = msgs;
        });
        return {
            signedIn: Boolean(currentUser),
            currentUid: uid,
            currentUsername: getValidCurrentUsername(),
            loungeMessages: liveLoungeMessages,
            loungeUnread: isLiveThreadUnread('live_lounge'),
            players: otherPlayers,
            dmMessagesByChatId: dmMessagesObj,
            getAvatarSvgForUid
        };
    },
    openDirectChatListener: otherUid => {
        if (!currentUser || !otherUid) return;
        const chatId = makeDmChatId(currentUser.uid, otherUid);
        attachDirectChatMessagesListener(chatId);
        markLiveChatRead(`live_dm_${otherUid}`);
    },
    markLiveChatRead,
    sendLoungeMessage,
    sendDirectMessage,
    refreshLivePlayers: async () => {
        try {
            await fetchPlayersList();
            if (typeof window.onLiveStatChatUpdated === 'function') window.onLiveStatChatUpdated();
        } catch (err) {
            console.warn('Could not refresh players for LabTeams:', err);
        }
    },
    messagePlayerFromScoreboard: otherUid => {
        closeScoreboardModal();
        if (typeof window.openStatChatThread === 'function') {
            window.openStatChatThread(`live_dm_${otherUid}`);
        }
    },
    openScoreboardModal,
    closeScoreboardModal,
    sortScoreboardBy,
    refreshScoreboard: async () => {
        if (currentUser && typeof window.getGameSaveSnapshot === 'function') {
            await syncToCloud(window.getGameSaveSnapshot());
        }
        await fetchPlayersList();
        renderScoreboardContent();
    },
    openAchievementsModal,
    closeAchievementsModal,
    switchAchievementsTab: tab => {
        activeAchievementsTab = tab;
        renderAchievementsModal();
    },
    setAchievementFilter: category => {
        activeCategoryFilter = category;
        renderAchievementsModal();
    },
    selectCommunityPlayer: uid => {
        selectedShowcaseUid = uid;
        renderAchievementsModal();
    },
    inspectPlayerAchievements: uid => {
        closeScoreboardModal();
        openAchievementsModal('community', uid);
    },
    syncNow: async () => {
        if (!currentUser || typeof window.getGameSaveSnapshot !== 'function') return;
        updateSaveStatusText('Syncing to cloud...');
        await syncToCloud(window.getGameSaveSnapshot());
    },
    onGameStateChanged: snapshot => {
        if (!snapshot || isApplyingCloudSave) return;
        const newlyUnlocked = evaluateAchievements(snapshot, { showToasts: true });
        renderAccountPanel();
        if (currentUser) {
            scheduleCloudSync(snapshot, newlyUnlocked.length > 0);
        }
    },
    handleSimulatorReset: async () => {
        if (cloudSyncTimer !== null) {
            clearTimeout(cloudSyncTimer);
            cloudSyncTimer = null;
        }
        if (currentUser) {
            try {
                await deleteDoc(doc(db, 'saves', currentUser.uid));
            } catch (error) {
                console.warn('Could not delete cloud save on reset:', error);
            }
        }
    },
    isSignedIn: () => Boolean(currentUser)
};

/* --- INITIALIZE AUTH LISTENER --- */
onAuthStateChanged(auth, async user => {
    currentUser = user;
    if (user) {
        if (!isAuthFlowBusy) {
            await hydrateUserFromCloud(user, { preferLocalSnapshot: false });
        }
        startLiveChatListeners(user);
        if (typeof window.refreshPersonnelViews === 'function') {
            window.refreshPersonnelViews();
        }
    } else {
        stopLiveChatListeners();
        currentProfile = null;
        unlockedAchievements = loadLocalAchievements();
        if (typeof window.getGameSaveSnapshot === 'function') {
            evaluateAchievements(window.getGameSaveSnapshot(), { showToasts: false });
        }
        renderAccountPanel();
        if (typeof window.refreshPersonnelViews === 'function') {
            window.refreshPersonnelViews();
        }
    }
});

// Evaluate initial guest state immediately on load
if (typeof window.getGameSaveSnapshot === 'function') {
    evaluateAchievements(window.getGameSaveSnapshot(), { showToasts: false });
}
renderAccountPanel();
if (typeof window.refreshPersonnelViews === 'function') {
    window.refreshPersonnelViews();
}
