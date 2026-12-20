/**
 * 16-Bit Pixel-Art Avatar Studio
 * Renders crisp 32x32 pixel-art SVG director portraits with customizable
 * gender presentation, skin tones, head shapes, hair styles & colors,
 * scrub accent colors, glasses, beards, earrings, and classic + outrageous hats.
 */

export const AVATAR_OPTIONS = {
    gender: [
        { id: 'male', label: 'Male' },
        { id: 'female', label: 'Female' },
        { id: 'neutral', label: 'Neutral' }
    ],
    skin: [
        { id: 'porcelain', label: 'Porcelain', base: '#fde4d3', shadow: '#e4b79b', highlight: '#fff2e8', cheek: '#f6b3a5' },
        { id: 'fair', label: 'Fair', base: '#f5cfa8', shadow: '#d4a376', highlight: '#ffe2c2', cheek: '#ec9c8a' },
        { id: 'warm', label: 'Warm', base: '#e5b384', shadow: '#c28959', highlight: '#f3c99f', cheek: '#da866e' },
        { id: 'tan', label: 'Tan', base: '#cf9262', shadow: '#a86d41', highlight: '#dfa77b', cheek: '#c47152' },
        { id: 'olive', label: 'Olive', base: '#c5996c', shadow: '#9c734b', highlight: '#d7b086', cheek: '#b47458' },
        { id: 'brown', label: 'Brown', base: '#96613e', shadow: '#6f4226', highlight: '#b07a54', cheek: '#8a4c36' },
        { id: 'deep', label: 'Deep', base: '#623b26', shadow: '#422516', highlight: '#7d4f36', cheek: '#5d3024' }
    ],
    headShape: [
        { id: 'oval', label: 'Oval' },
        { id: 'round', label: 'Round' },
        { id: 'square', label: 'Square' },
        { id: 'heart', label: 'Heart' },
        { id: 'long', label: 'Long' }
    ],
    hairStyle: [
        { id: 'short', label: 'Classic Short' },
        { id: 'spiky', label: 'Spiky' },
        { id: 'side_part', label: 'Side Part' },
        { id: 'curly', label: 'Curly / Afro' },
        { id: 'bob', label: 'Bob Cut' },
        { id: 'long', label: 'Long Flowing' },
        { id: 'ponytail', label: 'High Ponytail' },
        { id: 'bun', label: 'Lab Bun' },
        { id: 'mohawk', label: 'Mohawk' },
        { id: 'bald', label: 'Bald' }
    ],
    hairColor: [
        { id: 'black', label: 'Black', base: '#1e222d', shadow: '#0d1017', highlight: '#3b4257' },
        { id: 'dark_brown', label: 'Espresso', base: '#3d261a', shadow: '#24140d', highlight: '#5c3b29' },
        { id: 'brown', label: 'Chestnut', base: '#6b4226', shadow: '#4a2b16', highlight: '#8e5c38' },
        { id: 'auburn', label: 'Auburn', base: '#8d3622', shadow: '#5e2114', highlight: '#b84f34' },
        { id: 'ginger', label: 'Ginger', base: '#c95e24', shadow: '#964014', highlight: '#eb8244' },
        { id: 'blonde', label: 'Blonde', base: '#dfba54', shadow: '#b38d2e', highlight: '#f6dc84' },
        { id: 'platinum', label: 'Platinum', base: '#dce3ec', shadow: '#aab5c4', highlight: '#f6f9fc' },
        { id: 'silver', label: 'Silver', base: '#94a3b8', shadow: '#64748b', highlight: '#cbd5e1' },
        { id: 'teal', label: 'Cyber Teal', base: '#0ea5a4', shadow: '#0b6f72', highlight: '#5eead4' },
        { id: 'magenta', label: 'Neon Pink', base: '#db2777', shadow: '#9d174d', highlight: '#f472b6' }
    ],
    shirtColor: [
        { id: 'sky', label: 'Lab Sky', base: '#0284c7', shadow: '#0369a1', highlight: '#38bdf8' },
        { id: 'navy', label: 'Navy', base: '#1e3a8a', shadow: '#172554', highlight: '#3b82f6' },
        { id: 'emerald', label: 'Scrub Green', base: '#059669', shadow: '#065f46', highlight: '#34d399' },
        { id: 'crimson', label: 'Heme Red', base: '#be123c', shadow: '#881337', highlight: '#fb7185' },
        { id: 'purple', label: 'CAP Violet', base: '#6d28d9', shadow: '#4c1d95', highlight: '#a78bfa' },
        { id: 'gold', label: 'Director Gold', base: '#b45309', shadow: '#78350f', highlight: '#fbbf24' }
    ],
    glasses: [
        { id: 'none', label: 'None' },
        { id: 'round', label: 'Round Wire' },
        { id: 'square', label: 'Lab Frames' },
        { id: 'safety', label: 'Safety Goggles' },
        { id: 'shades', label: 'Pixel Shades' },
        { id: 'monocle', label: 'Gold Monocle' }
    ],
    beard: [
        { id: 'none', label: 'None' },
        { id: 'stubble', label: 'Stubble' },
        { id: 'mustache', label: 'Handlebar' },
        { id: 'goatee', label: 'Goatee' },
        { id: 'full_beard', label: 'Full Beard' },
        { id: 'wizard_beard', label: 'Wizard Beard' }
    ],
    earrings: [
        { id: 'none', label: 'None' },
        { id: 'studs', label: 'Gold Studs' },
        { id: 'hoops', label: 'Gold Hoops' },
        { id: 'silver_drops', label: 'Silver Drops' },
        { id: 'gem_studs', label: 'Ruby Gems' }
    ],
    hat: [
        { id: 'none', label: 'None' },
        { id: 'cap', label: 'Baseball Cap' },
        { id: 'beanie', label: 'Knit Beanie' },
        { id: 'scrub_cap', label: 'Scrub Cap' },
        { id: 'fedora', label: 'Noir Fedora' },
        { id: 'crown', label: 'Royal Crown ★' },
        { id: 'wizard', label: 'Wizard Hat ★' },
        { id: 'top_hat', label: 'Tall Top Hat ★' },
        { id: 'cowboy', label: 'Cowboy Hat ★' },
        { id: 'viking', label: 'Viking Helm ★' },
        { id: 'chef', label: 'Chef Toque ★' },
        { id: 'dino', label: 'T-Rex Hood ★' },
        { id: 'propeller', label: 'Propeller Cap ★' },
        { id: 'ufo', label: 'Alien UFO ★' }
    ]
};

export const DEFAULT_AVATAR = {
    gender: 'male',
    skin: 'warm',
    headShape: 'oval',
    hairStyle: 'short',
    hairColor: 'dark_brown',
    shirtColor: 'sky',
    glasses: 'none',
    beard: 'none',
    earrings: 'none',
    hat: 'none'
};

export function sanitizeAvatar(input) {
    const src = input && typeof input === 'object' ? input : {};
    const out = {};
    for (const [key, defaultVal] of Object.entries(DEFAULT_AVATAR)) {
        const allowed = AVATAR_OPTIONS[key].map(o => o.id);
        out[key] = allowed.includes(src[key]) ? src[key] : defaultVal;
    }
    return out;
}

export function randomAvatar() {
    const pick = key => {
        const list = AVATAR_OPTIONS[key];
        return list[Math.floor(Math.random() * list.length)].id;
    };
    const gender = pick('gender');
    const hatRoll = Math.random();
    const hat = hatRoll < 0.25 ? 'none' : pick('hat');
    const beard = gender === 'female' ? (Math.random() < 0.08 ? pick('beard') : 'none') : (Math.random() < 0.45 ? pick('beard') : 'none');
    const glasses = Math.random() < 0.5 ? pick('glasses') : 'none';
    const earrings = Math.random() < 0.45 ? pick('earrings') : 'none';
    return sanitizeAvatar({
        gender,
        skin: pick('skin'),
        headShape: pick('headShape'),
        hairStyle: pick('hairStyle'),
        hairColor: pick('hairColor'),
        shirtColor: pick('shirtColor'),
        glasses,
        beard,
        earrings,
        hat
    });
}

function px(x, y, w, h, fill, opacity = null) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${opacity !== null ? ` opacity="${opacity}"` : ''}/>`;
}

function getPalette(group, id) {
    return AVATAR_OPTIONS[group].find(item => item.id === id) || AVATAR_OPTIONS[group][0];
}

function renderBackground(shirt) {
    return [
        px(0, 0, 32, 32, '#0c1526'),
        px(0, 0, 32, 10, '#132038'),
        px(0, 25, 32, 7, '#09101e'),
        // Subtle 16-bit checkerboard corner pixels
        px(1, 1, 1, 1, shirt.highlight, 0.22),
        px(3, 1, 1, 1, shirt.highlight, 0.14),
        px(1, 3, 1, 1, shirt.highlight, 0.14),
        px(30, 1, 1, 1, shirt.highlight, 0.22),
        px(28, 1, 1, 1, shirt.highlight, 0.14),
        px(30, 3, 1, 1, shirt.highlight, 0.14)
    ].join('');
}

function renderTorso(avatar, skin, shirt) {
    const isFemale = avatar.gender === 'female';
    const isMale = avatar.gender === 'male';
    const shoulderL = isFemale ? 8 : isMale ? 6 : 7;
    const shoulderW = isFemale ? 16 : isMale ? 20 : 18;
    const parts = [];

    // Neck
    parts.push(px(14, 21, 4, 4, skin.base));
    parts.push(px(14, 21, 4, 1, skin.shadow));
    parts.push(px(14, 22, 1, 2, skin.shadow));

    // Lab coat outer silhouette & pixel outline
    parts.push(px(shoulderL - 1, 25, shoulderW + 2, 7, '#0a0f1c'));
    parts.push(px(shoulderL, 24, shoulderW, 1, '#0a0f1c'));
    parts.push(px(shoulderL, 25, shoulderW, 7, '#f1f5f9'));
    // Lab coat shading
    parts.push(px(shoulderL, 25, 2, 7, '#cbd5e1'));
    parts.push(px(shoulderL + shoulderW - 2, 25, 2, 7, '#cbd5e1'));
    parts.push(px(shoulderL + 2, 25, 1, 7, '#e2e8f0'));
    parts.push(px(shoulderL + shoulderW - 3, 25, 1, 7, '#e2e8f0'));

    // Inner scrub / shirt V-neck
    parts.push(px(13, 24, 6, 8, shirt.base));
    parts.push(px(13, 24, 1, 8, shirt.shadow));
    parts.push(px(18, 24, 1, 8, shirt.shadow));
    parts.push(px(15, 25, 2, 7, shirt.highlight, 0.45));
    // Skin V-collar
    parts.push(px(14, 24, 4, 1, skin.base));
    if (isFemale) parts.push(px(15, 25, 2, 1, skin.base));

    // Lapels
    parts.push(px(12, 24, 1, 5, '#cbd5e1'));
    parts.push(px(19, 24, 1, 5, '#cbd5e1'));
    parts.push(px(11, 25, 1, 4, '#ffffff'));
    parts.push(px(20, 25, 1, 4, '#ffffff'));

    // Stethoscope / Medical Director ID badge detail
    parts.push(px(12, 24, 1, 3, '#38bdf8'));
    parts.push(px(19, 24, 1, 3, '#38bdf8'));
    parts.push(px(13, 27, 1, 2, '#94a3b8'));
    parts.push(px(18, 27, 1, 2, '#94a3b8'));
    parts.push(px(14, 28, 4, 1, '#94a3b8'));
    // Gold director badge on coat pocket
    parts.push(px(shoulderL + shoulderW - 5, 28, 3, 3, '#fbbf24'));
    parts.push(px(shoulderL + shoulderW - 4, 29, 1, 1, '#fef08a'));

    return parts.join('');
}

function renderHairBack(avatar, hair) {
    const s = avatar.hairStyle;
    const parts = [];
    if (s === 'long') {
        parts.push(px(8, 10, 16, 17, hair.shadow));
        parts.push(px(9, 11, 14, 15, hair.base));
        parts.push(px(9, 14, 2, 11, hair.highlight, 0.35));
        parts.push(px(21, 14, 2, 11, hair.highlight, 0.35));
    } else if (s === 'bob') {
        parts.push(px(8, 10, 16, 12, hair.shadow));
        parts.push(px(9, 11, 14, 10, hair.base));
    } else if (s === 'curly') {
        parts.push(px(7, 7, 18, 13, hair.shadow));
        parts.push(px(8, 6, 16, 13, hair.base));
        parts.push(px(9, 7, 3, 2, hair.highlight));
        parts.push(px(20, 7, 3, 2, hair.highlight));
        parts.push(px(8, 12, 2, 3, hair.highlight, 0.5));
        parts.push(px(22, 12, 2, 3, hair.highlight, 0.5));
    } else if (s === 'ponytail') {
        parts.push(px(13, 5, 6, 4, hair.shadow));
        parts.push(px(14, 4, 4, 4, hair.base));
        parts.push(px(19, 6, 4, 6, hair.shadow));
        parts.push(px(20, 7, 4, 9, hair.base));
        parts.push(px(21, 8, 2, 5, hair.highlight, 0.55));
        parts.push(px(21, 15, 3, 4, hair.shadow));
    } else if (s === 'bun') {
        parts.push(px(12, 4, 8, 5, hair.shadow));
        parts.push(px(13, 4, 6, 4, hair.base));
        parts.push(px(14, 5, 3, 1, hair.highlight));
        parts.push(px(12, 8, 8, 1, '#38bdf8')); // Scrunchie accent
    }
    return parts.join('');
}

function renderHead(avatar, skin) {
    const shape = avatar.headShape;
    const isFemale = avatar.gender === 'female';
    const isMale = avatar.gender === 'male';
    const parts = [];

    // Ears
    parts.push(px(9, 14, 2, 4, skin.shadow));
    parts.push(px(10, 15, 1, 2, skin.base));
    parts.push(px(21, 14, 2, 4, skin.shadow));
    parts.push(px(21, 15, 1, 2, skin.base));

    // Head shapes (centered at x=16, y=10..22)
    if (shape === 'round') {
        parts.push(px(10, 10, 12, 11, '#0a0f1c'));
        parts.push(px(11, 9, 10, 13, '#0a0f1c'));
        parts.push(px(10, 11, 12, 9, skin.base));
        parts.push(px(11, 10, 10, 11, skin.base));
        parts.push(px(12, 21, 8, 1, skin.shadow));
        parts.push(px(10, 11, 1, 8, skin.shadow));
        parts.push(px(21, 11, 1, 8, skin.shadow));
        parts.push(px(12, 11, 3, 1, skin.highlight));
    } else if (shape === 'square') {
        parts.push(px(10, 9, 12, 13, '#0a0f1c'));
        parts.push(px(11, 10, 10, 11, skin.base));
        parts.push(px(10, 11, 12, 10, skin.base));
        parts.push(px(11, 21, 10, 1, skin.shadow));
        parts.push(px(10, 19, 1, 2, skin.shadow));
        parts.push(px(21, 19, 1, 2, skin.shadow));
        parts.push(px(12, 11, 3, 1, skin.highlight));
    } else if (shape === 'heart') {
        parts.push(px(10, 10, 12, 8, '#0a0f1c'));
        parts.push(px(11, 9, 10, 11, '#0a0f1c'));
        parts.push(px(13, 20, 6, 2, '#0a0f1c'));
        parts.push(px(10, 11, 12, 6, skin.base));
        parts.push(px(11, 10, 10, 9, skin.base));
        parts.push(px(12, 19, 8, 2, skin.base));
        parts.push(px(14, 21, 4, 1, skin.shadow));
        parts.push(px(12, 11, 3, 1, skin.highlight));
    } else if (shape === 'long') {
        parts.push(px(11, 9, 10, 14, '#0a0f1c'));
        parts.push(px(11, 10, 10, 12, skin.base));
        parts.push(px(12, 9, 8, 1, skin.base));
        parts.push(px(12, 22, 8, 1, skin.shadow));
        parts.push(px(11, 18, 1, 4, skin.shadow));
        parts.push(px(20, 18, 1, 4, skin.shadow));
        parts.push(px(13, 10, 3, 1, skin.highlight));
    } else {
        // Oval (default)
        parts.push(px(11, 9, 10, 13, '#0a0f1c'));
        parts.push(px(10, 11, 12, 9, '#0a0f1c'));
        parts.push(px(11, 10, 10, 11, skin.base));
        parts.push(px(10, 12, 12, 7, skin.base));
        parts.push(px(12, 21, 8, 1, skin.shadow));
        parts.push(px(11, 19, 1, 2, skin.shadow));
        parts.push(px(20, 19, 1, 2, skin.shadow));
        parts.push(px(12, 11, 3, 1, skin.highlight));
    }

    // Subtle cheek blush
    parts.push(px(11, 17, 2, 1, skin.cheek, isFemale ? 0.65 : 0.35));
    parts.push(px(19, 17, 2, 1, skin.cheek, isFemale ? 0.65 : 0.35));

    // Eyes (16-bit two-tone + catchlight)
    parts.push(px(12, 14, 2, 2, '#0f172a'));
    parts.push(px(18, 14, 2, 2, '#0f172a'));
    parts.push(px(12, 14, 1, 1, '#f8fafc'));
    parts.push(px(18, 14, 1, 1, '#f8fafc'));

    // Eyebrows & eyelashes
    const browColor = getPalette('hairColor', avatar.hairColor).shadow;
    if (isFemale) {
        parts.push(px(11, 14, 1, 1, '#0f172a')); // subtle lash
        parts.push(px(20, 14, 1, 1, '#0f172a'));
        parts.push(px(12, 13, 2, 1, browColor, 0.85));
        parts.push(px(18, 13, 2, 1, browColor, 0.85));
    } else if (isMale) {
        parts.push(px(11, 13, 3, 1, browColor));
        parts.push(px(18, 13, 3, 1, browColor));
    } else {
        parts.push(px(12, 13, 2, 1, browColor));
        parts.push(px(18, 13, 2, 1, browColor));
    }

    // Nose hint
    parts.push(px(15, 16, 1, 2, skin.shadow, 0.75));

    // Mouth (friendly director smile)
    const mouthColor = isFemale ? '#c8606d' : '#9a5449';
    parts.push(px(14, 19, 4, 1, mouthColor));
    if (isFemale) {
        parts.push(px(15, 19, 2, 1, '#e17a86'));
    }

    return parts.join('');
}

function renderBeard(avatar, hair) {
    const b = avatar.beard;
    if (b === 'none') return '';
    const parts = [];
    if (b === 'stubble') {
        parts.push(px(11, 19, 1, 2, hair.shadow, 0.45));
        parts.push(px(13, 20, 6, 2, hair.shadow, 0.4));
        parts.push(px(20, 19, 1, 2, hair.shadow, 0.45));
        parts.push(px(13, 18, 6, 1, hair.shadow, 0.35));
    } else if (b === 'mustache') {
        parts.push(px(13, 18, 6, 1, hair.base));
        parts.push(px(12, 19, 2, 1, hair.shadow));
        parts.push(px(18, 19, 2, 1, hair.shadow));
        parts.push(px(14, 18, 2, 1, hair.highlight, 0.55));
    } else if (b === 'goatee') {
        parts.push(px(13, 18, 6, 1, hair.base));
        parts.push(px(13, 20, 6, 2, hair.base));
        parts.push(px(14, 22, 4, 1, hair.shadow));
        parts.push(px(15, 20, 2, 1, hair.highlight, 0.45));
    } else if (b === 'full_beard') {
        parts.push(px(10, 17, 2, 4, hair.base));
        parts.push(px(20, 17, 2, 4, hair.base));
        parts.push(px(11, 19, 10, 4, hair.base));
        parts.push(px(12, 22, 8, 2, hair.shadow));
        parts.push(px(13, 18, 6, 1, hair.base));
        parts.push(px(14, 19, 4, 1, '#9a5449')); // mouth opening
        parts.push(px(13, 20, 2, 2, hair.highlight, 0.45));
        parts.push(px(17, 20, 2, 2, hair.highlight, 0.45));
    } else if (b === 'wizard_beard') {
        parts.push(px(10, 17, 2, 5, hair.base));
        parts.push(px(20, 17, 2, 5, hair.base));
        parts.push(px(11, 18, 10, 7, hair.base));
        parts.push(px(12, 25, 8, 4, hair.base));
        parts.push(px(13, 28, 6, 3, hair.shadow));
        parts.push(px(15, 30, 2, 2, hair.shadow));
        parts.push(px(14, 19, 4, 1, '#9a5449'));
        parts.push(px(13, 20, 2, 7, hair.highlight, 0.55));
        parts.push(px(17, 21, 2, 6, hair.highlight, 0.45));
    }
    return parts.join('');
}

function renderHairFront(avatar, hair) {
    const s = avatar.hairStyle;
    if (s === 'bald') return '';
    const hasTightHat = ['cap', 'beanie', 'scrub_cap', 'fedora', 'top_hat', 'cowboy', 'viking', 'chef', 'dino', 'propeller', 'wizard'].includes(avatar.hat);
    const parts = [];

    if (s === 'short') {
        parts.push(px(10, 9, 12, 3, hair.base));
        parts.push(px(11, 8, 10, 2, hair.base));
        parts.push(px(10, 11, 2, 3, hair.shadow));
        parts.push(px(20, 11, 2, 3, hair.shadow));
        parts.push(px(12, 9, 4, 1, hair.highlight));
    } else if (s === 'spiky') {
        parts.push(px(10, 9, 12, 3, hair.base));
        parts.push(px(10, 11, 2, 3, hair.shadow));
        parts.push(px(20, 11, 2, 3, hair.shadow));
        if (!hasTightHat) {
            parts.push(px(10, 7, 2, 3, hair.base));
            parts.push(px(13, 6, 2, 4, hair.base));
            parts.push(px(16, 5, 2, 5, hair.highlight));
            parts.push(px(19, 6, 2, 4, hair.base));
            parts.push(px(21, 8, 2, 3, hair.shadow));
        }
    } else if (s === 'side_part') {
        parts.push(px(10, 9, 12, 3, hair.base));
        parts.push(px(11, 8, 10, 2, hair.base));
        parts.push(px(10, 11, 2, 4, hair.shadow));
        parts.push(px(20, 11, 2, 3, hair.shadow));
        parts.push(px(11, 10, 6, 2, hair.base));
        parts.push(px(12, 9, 5, 1, hair.highlight));
        parts.push(px(18, 9, 1, 2, hair.shadow)); // part line
    } else if (s === 'curly') {
        parts.push(px(10, 9, 12, 3, hair.base));
        parts.push(px(11, 11, 2, 2, hair.shadow));
        parts.push(px(19, 11, 2, 2, hair.shadow));
        parts.push(px(13, 9, 3, 1, hair.highlight));
    } else if (s === 'bob') {
        parts.push(px(10, 9, 12, 3, hair.base));
        parts.push(px(11, 8, 10, 2, hair.base));
        parts.push(px(9, 11, 3, 9, hair.base));
        parts.push(px(20, 11, 3, 9, hair.base));
        parts.push(px(9, 18, 2, 3, hair.shadow));
        parts.push(px(21, 18, 2, 3, hair.shadow));
        parts.push(px(12, 9, 5, 1, hair.highlight));
    } else if (s === 'long') {
        parts.push(px(10, 9, 12, 3, hair.base));
        parts.push(px(11, 8, 10, 2, hair.base));
        parts.push(px(9, 11, 2, 13, hair.base));
        parts.push(px(21, 11, 2, 13, hair.base));
        parts.push(px(12, 9, 4, 1, hair.highlight));
        parts.push(px(17, 10, 3, 2, hair.base));
    } else if (s === 'ponytail' || s === 'bun') {
        parts.push(px(10, 9, 12, 3, hair.base));
        parts.push(px(11, 8, 10, 2, hair.base));
        parts.push(px(10, 11, 2, 3, hair.shadow));
        parts.push(px(20, 11, 2, 3, hair.shadow));
        parts.push(px(13, 9, 4, 1, hair.highlight));
    } else if (s === 'mohawk') {
        if (!hasTightHat) {
            parts.push(px(14, 4, 4, 7, hair.base));
            parts.push(px(15, 3, 2, 7, hair.highlight));
            parts.push(px(14, 6, 1, 5, hair.shadow));
            parts.push(px(17, 6, 1, 5, hair.shadow));
        } else {
            parts.push(px(14, 9, 4, 2, hair.base));
        }
    }

    return parts.join('');
}

function renderEarrings(avatar) {
    const e = avatar.earrings;
    if (e === 'none') return '';
    const parts = [];
    if (e === 'studs') {
        parts.push(px(9, 17, 1, 1, '#fbbf24'));
        parts.push(px(22, 17, 1, 1, '#fbbf24'));
    } else if (e === 'hoops') {
        parts.push(px(8, 17, 2, 1, '#fbbf24'));
        parts.push(px(8, 18, 1, 2, '#f59e0b'));
        parts.push(px(9, 19, 1, 1, '#fbbf24'));
        parts.push(px(22, 17, 2, 1, '#fbbf24'));
        parts.push(px(23, 18, 1, 2, '#f59e0b'));
        parts.push(px(22, 19, 1, 1, '#fbbf24'));
    } else if (e === 'silver_drops') {
        parts.push(px(9, 17, 1, 1, '#e2e8f0'));
        parts.push(px(9, 18, 1, 2, '#94a3b8'));
        parts.push(px(9, 20, 1, 1, '#38bdf8'));
        parts.push(px(22, 17, 1, 1, '#e2e8f0'));
        parts.push(px(22, 18, 1, 2, '#94a3b8'));
        parts.push(px(22, 20, 1, 1, '#38bdf8'));
    } else if (e === 'gem_studs') {
        parts.push(px(9, 17, 1, 2, '#f43f5e'));
        parts.push(px(9, 17, 1, 1, '#fda4af'));
        parts.push(px(22, 17, 1, 2, '#f43f5e'));
        parts.push(px(22, 17, 1, 1, '#fda4af'));
    }
    return parts.join('');
}

function renderGlasses(avatar) {
    const g = avatar.glasses;
    if (g === 'none') return '';
    const parts = [];
    if (g === 'round') {
        parts.push(px(11, 13, 4, 1, '#cbd5e1'));
        parts.push(px(11, 16, 4, 1, '#cbd5e1'));
        parts.push(px(11, 14, 1, 2, '#cbd5e1'));
        parts.push(px(14, 14, 1, 2, '#cbd5e1'));
        parts.push(px(17, 13, 4, 1, '#cbd5e1'));
        parts.push(px(17, 16, 4, 1, '#cbd5e1'));
        parts.push(px(17, 14, 1, 2, '#cbd5e1'));
        parts.push(px(20, 14, 1, 2, '#cbd5e1'));
        parts.push(px(15, 14, 2, 1, '#cbd5e1'));
        parts.push(px(12, 14, 2, 2, '#7dd3fc', 0.25));
        parts.push(px(18, 14, 2, 2, '#7dd3fc', 0.25));
    } else if (g === 'square') {
        parts.push(px(10, 13, 5, 1, '#1e293b'));
        parts.push(px(10, 16, 5, 1, '#1e293b'));
        parts.push(px(10, 14, 1, 2, '#1e293b'));
        parts.push(px(14, 14, 1, 2, '#1e293b'));
        parts.push(px(17, 13, 5, 1, '#1e293b'));
        parts.push(px(17, 16, 5, 1, '#1e293b'));
        parts.push(px(17, 14, 1, 2, '#1e293b'));
        parts.push(px(21, 14, 1, 2, '#1e293b'));
        parts.push(px(15, 14, 2, 1, '#1e293b'));
        parts.push(px(11, 14, 3, 2, '#bae6fd', 0.22));
        parts.push(px(18, 14, 3, 2, '#bae6fd', 0.22));
    } else if (g === 'safety') {
        parts.push(px(10, 13, 12, 4, '#38bdf8', 0.35));
        parts.push(px(10, 13, 12, 1, '#e2e8f0'));
        parts.push(px(10, 16, 5, 1, '#e2e8f0'));
        parts.push(px(17, 16, 5, 1, '#e2e8f0'));
        parts.push(px(10, 14, 1, 2, '#94a3b8'));
        parts.push(px(21, 14, 1, 2, '#94a3b8'));
        parts.push(px(15, 15, 2, 1, '#e2e8f0'));
        parts.push(px(11, 14, 1, 1, '#ffffff', 0.8));
        parts.push(px(18, 14, 1, 1, '#ffffff', 0.8));
    } else if (g === 'shades') {
        parts.push(px(10, 13, 5, 3, '#090d16'));
        parts.push(px(17, 13, 5, 3, '#090d16'));
        parts.push(px(15, 14, 2, 1, '#334155'));
        parts.push(px(11, 14, 1, 1, '#38bdf8'));
        parts.push(px(12, 14, 1, 1, '#ffffff', 0.7));
        parts.push(px(18, 14, 1, 1, '#38bdf8'));
        parts.push(px(19, 14, 1, 1, '#ffffff', 0.7));
    } else if (g === 'monocle') {
        parts.push(px(17, 13, 4, 1, '#fbbf24'));
        parts.push(px(17, 16, 4, 1, '#fbbf24'));
        parts.push(px(17, 14, 1, 2, '#fbbf24'));
        parts.push(px(20, 14, 1, 2, '#fbbf24'));
        parts.push(px(18, 14, 2, 2, '#fef08a', 0.25));
        parts.push(px(21, 16, 1, 5, '#d97706')); // gold chain
    }
    return parts.join('');
}

function renderHat(avatar, shirt) {
    const h = avatar.hat;
    if (h === 'none') return '';
    const parts = [];

    if (h === 'cap') {
        parts.push(px(10, 6, 12, 4, shirt.base));
        parts.push(px(11, 5, 10, 2, shirt.highlight));
        parts.push(px(10, 9, 15, 2, shirt.shadow));
        parts.push(px(15, 7, 2, 2, '#f8fafc'));
    } else if (h === 'beanie') {
        parts.push(px(10, 5, 12, 5, '#dc2626'));
        parts.push(px(11, 4, 10, 2, '#ef4444'));
        parts.push(px(9, 8, 14, 2, '#991b1b'));
        parts.push(px(11, 8, 2, 2, '#b91c1c'));
        parts.push(px(15, 8, 2, 2, '#b91c1c'));
        parts.push(px(19, 8, 2, 2, '#b91c1c'));
        parts.push(px(14, 2, 4, 2, '#fecaca')); // pom-pom
    } else if (h === 'scrub_cap') {
        parts.push(px(10, 6, 12, 4, '#0d9488'));
        parts.push(px(11, 5, 10, 2, '#14b8a6'));
        parts.push(px(10, 9, 12, 1, '#115e59'));
        parts.push(px(15, 6, 2, 3, '#f8fafc')); // medical cross
        parts.push(px(14, 7, 4, 1, '#f8fafc'));
    } else if (h === 'fedora') {
        parts.push(px(11, 5, 10, 4, '#334155'));
        parts.push(px(12, 4, 8, 2, '#475569'));
        parts.push(px(11, 8, 10, 1, '#f59e0b')); // ribbon
        parts.push(px(7, 9, 18, 2, '#1e293b'));
    } else if (h === 'crown') {
        parts.push(px(10, 8, 12, 2, '#b45309'));
        parts.push(px(10, 4, 2, 5, '#fbbf24'));
        parts.push(px(15, 3, 2, 6, '#fbbf24'));
        parts.push(px(20, 4, 2, 5, '#fbbf24'));
        parts.push(px(10, 6, 12, 3, '#f59e0b'));
        parts.push(px(12, 5, 3, 2, '#fbbf24'));
        parts.push(px(17, 5, 3, 2, '#fbbf24'));
        parts.push(px(15, 7, 2, 1, '#ef4444')); // ruby
        parts.push(px(11, 7, 1, 1, '#38bdf8')); // sapphires
        parts.push(px(20, 7, 1, 1, '#38bdf8'));
    } else if (h === 'wizard') {
        parts.push(px(6, 9, 20, 2, '#312e81'));
        parts.push(px(8, 8, 16, 1, '#4338ca'));
        parts.push(px(10, 6, 12, 3, '#3730a3'));
        parts.push(px(12, 4, 8, 3, '#4f46e5'));
        parts.push(px(14, 2, 5, 2, '#4338ca'));
        parts.push(px(16, 1, 4, 1, '#6366f1'));
        parts.push(px(10, 8, 12, 1, '#fbbf24')); // gold band
        parts.push(px(13, 5, 1, 1, '#fef08a')); // stars
        parts.push(px(17, 6, 1, 1, '#fef08a'));
        parts.push(px(15, 3, 1, 1, '#fef08a'));
    } else if (h === 'top_hat') {
        parts.push(px(7, 9, 18, 2, '#090d16'));
        parts.push(px(10, 1, 12, 8, '#111827'));
        parts.push(px(11, 1, 2, 7, '#334155')); // silk sheen
        parts.push(px(10, 7, 12, 2, '#be123c')); // crimson band
        parts.push(px(10, 1, 12, 1, '#1f2937'));
    } else if (h === 'cowboy') {
        parts.push(px(5, 8, 22, 2, '#78350f'));
        parts.push(px(4, 7, 3, 2, '#92400e')); // upturned brim
        parts.push(px(25, 7, 3, 2, '#92400e'));
        parts.push(px(10, 4, 12, 5, '#b45309'));
        parts.push(px(11, 3, 4, 2, '#d97706'));
        parts.push(px(17, 3, 4, 2, '#d97706'));
        parts.push(px(10, 7, 12, 1, '#451a03')); // leather band
        parts.push(px(15, 7, 2, 1, '#fbbf24')); // buckle
    } else if (h === 'viking') {
        parts.push(px(9, 6, 14, 4, '#64748b'));
        parts.push(px(10, 4, 12, 3, '#94a3b8'));
        parts.push(px(15, 4, 2, 6, '#475569'));
        parts.push(px(9, 9, 14, 1, '#fbbf24')); // gold trim
        // Big curved horns!
        parts.push(px(6, 5, 3, 2, '#fef3c7'));
        parts.push(px(5, 3, 2, 3, '#fde68a'));
        parts.push(px(6, 2, 2, 1, '#ffffff'));
        parts.push(px(23, 5, 3, 2, '#fef3c7'));
        parts.push(px(25, 3, 2, 3, '#fde68a'));
        parts.push(px(24, 2, 2, 1, '#ffffff'));
    } else if (h === 'chef') {
        parts.push(px(10, 7, 12, 3, '#e2e8f0'));
        parts.push(px(8, 3, 16, 5, '#ffffff'));
        parts.push(px(10, 1, 12, 3, '#ffffff'));
        parts.push(px(12, 2, 1, 5, '#cbd5e1'));
        parts.push(px(16, 2, 1, 5, '#cbd5e1'));
        parts.push(px(19, 2, 1, 5, '#cbd5e1'));
        parts.push(px(10, 9, 12, 1, '#94a3b8'));
    } else if (h === 'dino') {
        // Outrageous 16-bit T-Rex Hood!
        parts.push(px(8, 4, 16, 6, '#16a34a'));
        parts.push(px(9, 3, 14, 2, '#22c55e'));
        parts.push(px(8, 9, 2, 10, '#15803d'));
        parts.push(px(22, 9, 2, 10, '#15803d'));
        // Orange dorsal spikes
        parts.push(px(11, 1, 2, 2, '#f97316'));
        parts.push(px(15, 1, 2, 2, '#f97316'));
        parts.push(px(19, 1, 2, 2, '#f97316'));
        // Dino eyes on top
        parts.push(px(10, 5, 2, 2, '#fef08a'));
        parts.push(px(11, 5, 1, 1, '#0f172a'));
        parts.push(px(20, 5, 2, 2, '#fef08a'));
        parts.push(px(20, 5, 1, 1, '#0f172a'));
        // Pixel teeth over forehead!
        parts.push(px(10, 9, 2, 2, '#ffffff'));
        parts.push(px(13, 9, 2, 2, '#ffffff'));
        parts.push(px(17, 9, 2, 2, '#ffffff'));
        parts.push(px(20, 9, 2, 2, '#ffffff'));
    } else if (h === 'propeller') {
        // Rainbow propeller beanie!
        parts.push(px(10, 6, 3, 4, '#ef4444'));
        parts.push(px(13, 6, 3, 4, '#fbbf24'));
        parts.push(px(16, 6, 3, 4, '#22c55e'));
        parts.push(px(19, 6, 3, 4, '#3b82f6'));
        parts.push(px(11, 5, 10, 1, '#a855f7'));
        parts.push(px(15, 3, 2, 3, '#cbd5e1')); // shaft
        parts.push(px(10, 2, 12, 1, '#fbbf24')); // spinning blades
        parts.push(px(15, 2, 2, 1, '#ef4444')); // center cap
    } else if (h === 'ufo') {
        // Hovering mini UFO + tractor beam!
        parts.push(px(12, 8, 8, 2, '#4ade80', 0.3)); // tractor glow
        parts.push(px(7, 5, 18, 3, '#94a3b8'));
        parts.push(px(9, 4, 14, 1, '#cbd5e1'));
        parts.push(px(11, 1, 10, 4, '#38bdf8', 0.85)); // glass dome
        parts.push(px(14, 2, 4, 2, '#4ade80')); // tiny alien inside!
        parts.push(px(14, 2, 1, 1, '#0f172a'));
        parts.push(px(17, 2, 1, 1, '#0f172a'));
        // Blinking saucer lights
        parts.push(px(9, 6, 2, 1, '#f43f5e'));
        parts.push(px(15, 6, 2, 1, '#facc15'));
        parts.push(px(21, 6, 2, 1, '#4ade80'));
    }

    return parts.join('');
}

/**
 * Render a crisp 16-bit SVG string for the given avatar configuration.
 */
export function renderAvatarSvg(avatarInput, { size = 48, className = 'pixel-avatar-svg', label = 'Director avatar' } = {}) {
    const avatar = sanitizeAvatar(avatarInput);
    const skin = getPalette('skin', avatar.skin);
    const hair = getPalette('hairColor', avatar.hairColor);
    const shirt = getPalette('shirtColor', avatar.shirtColor);

    const layers = [
        renderBackground(shirt),
        renderHairBack(avatar, hair),
        renderTorso(avatar, skin, shirt),
        renderHead(avatar, skin),
        renderEarrings(avatar),
        renderBeard(avatar, hair),
        renderHairFront(avatar, hair),
        renderGlasses(avatar),
        renderHat(avatar, shirt)
    ].join('');

    return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 32 32" role="img" aria-label="${label}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${layers}</svg>`;
}
