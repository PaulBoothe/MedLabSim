
        /** --- GAME STATE & CONFIG --- */
        const gameConfig = {
            startingBudget: 18000,
            revenuePerTest: 10,
            waiverFee: 248,
            ppmFee: 297,
            registrationFee: 1500,
            highComplexityUpgradeFee: 250,
            sendOutCostPerSpecimen: 6,
            facilityOverhead: { none: 0, waived: 0, ppm: 0, moderate: 150, high: 300 }
        };
        const SAVE_STORAGE_KEY = 'medical-laboratory-simulator-save-v1';
        const CLIA_COMPETENCY_ELEMENTS = [
            'Direct observation of routine patient test performance (specimen prep, processing, testing)',
            'Monitoring the recording and reporting of test results (including critical values & flags)',
            'Review of intermediate test results, QC records, PT results, and preventive maintenance logs',
            'Direct observation of instrument maintenance and function checks',
            'Assessment of test performance via previously analyzed specimens, blind samples, or external PT',
            'Evaluation of problem-solving skills and troubleshooting workflow'
        ];
        const personnelRoles = [
            {
                id: 'mla',
                tier: 'Tier 1 · Entry',
                title: 'Medical Laboratory Assistant (MLA)',
                hireable: true,
                degree: 'High School Diploma / Phlebotomy or Lab Assistant Certificate',
                schoolingSummary: 'High school diploma or GED plus phlebotomy / laboratory assistant certificate or structured on-the-job training. No college clinical laboratory degree required.',
                degreeLevel: 'cert',
                clinicalLabScience: false,
                nonwaivedExperience: false,
                baseExperienceYears: 1,
                description: 'Supports specimen receipt, labeling, preparation, and CLIA-waived testing. Does not perform moderate- or high-complexity testing or QC review.',
                annualSalary: 43700,
                salary: 43700 / 365,
                unlockDay: 1,
                delegationEligibility: [
                    { role: 'CLIA-Waived Testing (IFU)', eligible: true, timing: 'Day 1 (after IFU training)', note: 'May perform CLIA-waived tests under a Certificate of Waiver following manufacturer instructions.' },
                    { role: 'Technical Consultant (Moderate · §493.1411)', eligible: false, timing: 'Not Eligible', note: 'Requires at least an Associate degree in MLT (+ 4 yrs) or Bachelor’s in MLS (+ 2 yrs).' },
                    { role: 'General Supervisor (High · §493.1461)', eligible: false, timing: 'Not Eligible', note: 'Requires at least an Associate degree in lab science (+ 2 yrs) or Bachelor’s (+ 1 yr).' },
                    { role: 'Technical Supervisor (High · §493.1449)', eligible: false, timing: 'Not Eligible', note: 'Requires at least a Bachelor’s degree in lab science (+ 4 yrs) or Master’s/MD/DO/PhD.' },
                    { role: 'QC Troubleshooting & Monthly Review Designee', eligible: false, timing: 'Not Eligible', note: 'Nonwaived QC review delegation requires qualified supervisory technical personnel.' },
                    { role: 'Clinical Consultant (§493.1417 / §493.1455)', eligible: false, timing: 'Not Eligible', note: 'Requires MD/DO/DPM or board-certified doctoral scientist.' }
                ]
            },
            {
                id: 'mlt',
                tier: 'Tier 2 · Technical',
                title: 'Medical Laboratory Technician (MLT)',
                hireable: true,
                degree: 'Associate Degree (MLT)',
                schoolingSummary: '2-year Associate of Applied Science (AAS) degree in Medical Laboratory Technology from an accredited clinical laboratory program (plus clinical rotations and national MLT certification). Starts in-game with 2.0 years of nonwaived lab experience and gains experience as days pass.',
                degreeLevel: 'associate',
                clinicalLabScience: true,
                nonwaivedExperience: true,
                baseExperienceYears: 2,
                description: 'Performs routine moderate-complexity testing, bench QC troubleshooting, and analyzer operations.',
                annualSalary: 63520,
                salary: 63520 / 365,
                unlockDay: 1,
                delegationEligibility: [
                    { role: 'General Supervisor (High · §493.1461)', eligible: true, timing: 'After 2 years (high-complexity exp.)', note: 'Eligible with written permission from the Director for day-to-day high-complexity supervision and 6-element competency assessments.' },
                    { role: 'QC Troubleshooting & Monthly Review Designee', eligible: true, timing: 'After 2 years (nonwaived exp.)', note: 'Bench QC troubleshooting is part of normal duties; formal monthly QC review oversight can be delegated in writing once qualified as a supervisor.' },
                    { role: 'Technical Consultant (Moderate · §493.1411(b)(5))', eligible: true, timing: 'After 4 years (nonwaived exp.)', note: 'Under the Dec 28, 2024 CLIA Final Rule (CMS-3326-F), an Associate-degree MLT qualifies with ≥ 4 years of nonwaived specialty experience and written Director permission.' },
                    { role: 'Technical Supervisor (High · §493.1449)', eligible: false, timing: 'Not Eligible (Associate Degree)', note: 'CLIA requires at least a Bachelor’s degree (+ 4 yrs), Master’s (+ 2 yrs), or MD/DO/PhD for High-Complexity Technical Supervisor.' },
                    { role: 'Clinical Consultant (§493.1417 / §493.1455)', eligible: false, timing: 'Not Eligible', note: 'Requires MD/DO/DPM or board-certified doctoral scientist.' }
                ]
            },
            {
                id: 'mls',
                tier: 'Tier 3 · Advanced Technical',
                title: 'Medical Laboratory Scientist (MLS)',
                hireable: true,
                degree: 'Bachelor’s Degree (MLS/CLS)',
                schoolingSummary: '4-year Bachelor of Science (BS) degree in Medical Laboratory Science / Clinical Laboratory Science from an accredited program (plus clinical practicum and national MLS certification). Starts in-game with 2.0 years of nonwaived experience and accrues experience as days pass.',
                degreeLevel: 'bachelor',
                clinicalLabScience: true,
                nonwaivedExperience: true,
                baseExperienceYears: 2,
                description: 'Performs high-complexity bench testing and manual differentials, leads troubleshooting, and advances into CLIA supervisory roles via Delegation.',
                annualSalary: 81330,
                salary: 81330 / 365,
                unlockDay: 1,
                delegationEligibility: [
                    { role: 'General Supervisor (High · §493.1461)', eligible: true, timing: 'After 1 year (high-complexity exp.)', note: 'Eligible with written permission for day-to-day bench supervision and high-complexity 6-element competency assessments.' },
                    { role: 'QC Troubleshooting & Monthly Review Designee', eligible: true, timing: 'After 1 year (nonwaived exp.)', note: 'Eligible with written permission from the Director for QC troubleshooting oversight and monthly QC review.' },
                    { role: 'Technical Consultant (Moderate · §493.1411)', eligible: true, timing: 'After 2 years (nonwaived exp.)', note: 'Eligible with written permission for moderate-complexity technical oversight and 6-element competency assessments.' },
                    { role: 'Technical Supervisor (High · §493.1449)', eligible: true, timing: 'After 4 years (high-complexity exp.)', note: 'Eligible with written permission once reaching 4.0 years of high-complexity experience in the specialty.' },
                    { role: 'Clinical Consultant (§493.1417 / §493.1455)', eligible: false, timing: 'Not Eligible', note: 'Requires MD/DO/DPM or board-certified doctoral scientist.' }
                ]
            },
            { id: 'lead_tech', tier: 'Tier 4 · Legacy Leadership', title: 'Lead Tech / Supervisor', hireable: false, degree: 'Bachelor’s Degree (MLS/CLS)', schoolingSummary: '4-year Bachelor’s degree in MLS/CLS with 5+ years of high-complexity laboratory experience.', degreeLevel: 'bachelor', clinicalLabScience: true, nonwaivedExperience: true, baseExperienceYears: 5, description: 'Legacy supervisory hire; leadership positions are now delegated to qualified MLTs and MLSs in the Delegation tab.', annualSalary: 92000, salary: 92000 / 365, unlockDay: 30 },
            { id: 'lis_specialist', tier: 'Tier 5 · Legacy Systems', title: 'LIS Specialist', hireable: false, degree: 'Bachelor’s Degree (Health IT)', schoolingSummary: 'Bachelor’s degree in Health Information Technology / Informatics (non-clinical degree).', degreeLevel: 'bachelor_it', clinicalLabScience: false, nonwaivedExperience: false, baseExperienceYears: 3, description: 'Supports interface verification, result mapping, and auto-verification rules.', annualSalary: 105000, salary: 105000 / 365, unlockDay: 45 },
            { id: 'qa_officer', tier: 'Tier 6 · Legacy Quality', title: 'QA / Compliance Officer', hireable: false, degree: 'Bachelor’s Degree (MLS / QA)', schoolingSummary: 'Bachelor’s degree in MLS with 4+ years of nonwaived laboratory QA experience.', degreeLevel: 'bachelor', clinicalLabScience: true, nonwaivedExperience: true, baseExperienceYears: 4, description: 'Coordinates QC and PT review tracking and inspection readiness.', annualSalary: 90000, salary: 90000 / 365, unlockDay: 75 },
            {
                id: 'medical_director',
                tier: 'Laboratory Director',
                title: 'Medical Director',
                hireable: false,
                degree: 'MD/DO (Board-Certified Pathologist)',
                schoolingSummary: 'Doctor of Medicine (MD) or Doctor of Osteopathic Medicine (DO) with AP/CP or CP Pathology board certification (or CLIA-qualified doctoral scientist under 42 CFR §493.1443).',
                degreeLevel: 'md',
                clinicalLabScience: true,
                nonwaivedExperience: true,
                baseExperienceYears: 10,
                description: 'Provides laboratory direction, approves procedures and verification, delegates supervision in writing, and leads compliance.',
                annualSalary: 0,
                salary: 0,
                playerRole: true,
                unlockDay: 1,
                delegationEligibility: [
                    { role: 'Laboratory Director (§493.1405 / §493.1443)', eligible: true, timing: 'Permanent (Non-Delegable)', note: 'Retains ultimate legal accountability, new/revised SOP approval, IQCP sign-off, delegation authorization, and semi-annual on-site visits.' },
                    { role: 'Clinical Consultant, Technical Consultant, Technical Supervisor & General Supervisor', eligible: true, timing: 'Inherent Authority (Day 1)', note: 'A qualified Laboratory Director automatically qualifies to fill any CLIA supervisory or consultant role without needing written permission.' }
                ]
            }
        ];
        const DELEGATION_POSITIONS = [
            {
                id: 'lab_director',
                title: 'Laboratory Director',
                citation: '42 CFR §493.1405 / §493.1443',
                scope: 'Non-Delegable Core Authority',
                lockedToDirector: true,
                requiresWrittenPermission: false,
                requirementsText: 'MD/DO (Board-Certified Pathologist) or CLIA-qualified Doctoral Director — held permanently by You.',
                dutiesText: 'Ultimate legal accountability, approving new/substantively revised SOPs, signing IQCPs, authorizing delegations, and semi-annual on-site visits.'
            },
            {
                id: 'clinical_consultant',
                title: 'Clinical Consultant',
                citation: '42 CFR §493.1417 / §493.1455',
                scope: 'Moderate & High Complexity',
                lockedToDirector: false,
                requiresWrittenPermission: true,
                requirementsText: 'MD/DO/DPM or board-certified doctoral scientist. MLAs, MLTs, and MLSs do not qualify.',
                dutiesText: 'Provides clinical consultation on test ordering, result interpretation, and clinical impact of quality failures.'
            },
            {
                id: 'technical_consultant',
                title: 'Technical Consultant',
                citation: '42 CFR §493.1411 (Dec 2024 CMS-3326-F)',
                scope: 'Moderate Complexity',
                lockedToDirector: false,
                requiresWrittenPermission: true,
                requirementsText: 'MD/DO/PhD, OR Bachelor’s (MLS/CLS) + ≥ 2 yrs nonwaived exp., OR Associate (MLT) + ≥ 4 yrs nonwaived exp.',
                dutiesText: 'Technical oversight for moderate-complexity testing, method selection, resolving technical/QC problems, and 6-element competency assessments.'
            },
            {
                id: 'technical_supervisor',
                title: 'Technical Supervisor',
                citation: '42 CFR §493.1449',
                scope: 'High Complexity',
                lockedToDirector: false,
                requiresWrittenPermission: true,
                requirementsText: 'MD/DO/PhD, OR Master’s + ≥ 2 yrs high-complexity exp., OR Bachelor’s (MLS/CLS) + ≥ 4 yrs high-complexity exp. (Associate MLT ineligible).',
                dutiesText: 'Technical oversight for high-complexity testing (e.g., manual diffs), verification oversight, PT review, and high-complexity competency supervision.'
            },
            {
                id: 'general_supervisor',
                title: 'General Supervisor',
                citation: '42 CFR §493.1461 & §493.1463',
                scope: 'High Complexity',
                lockedToDirector: false,
                requiresWrittenPermission: true,
                requirementsText: 'Director/Tech Supervisor, OR Bachelor’s (MLS) + ≥ 1 yr high-complexity exp., OR Associate (MLT) + ≥ 2 yrs high-complexity exp.',
                dutiesText: 'Day-to-day bench supervision, monitoring test analyses & QC corrective actions, and delegated high-complexity 6-element competency assessments.'
            },
            {
                id: 'qc_designee',
                title: 'QC Troubleshooting & Monthly Review Designee',
                citation: '42 CFR §493.1256 / CAP Quality Management',
                scope: 'Nonwaived QC Oversight',
                lockedToDirector: false,
                requiresWrittenPermission: true,
                requirementsText: 'Medical Director, OR qualified supervisory/technical personnel (MLS ≥ 1 yr or MLT ≥ 2 yrs; MLA ineligible).',
                dutiesText: 'Formal written delegation to lead out-of-control QC troubleshooting, approve remedial actions, and perform monthly QC review (Director retains ultimate oversight).'
            }
        ];
        function createDefaultDelegationState() {
            return {
                clinical_consultant: { assigneeId: 'player-medical-director', writtenPermission: false, issuedDay: 1 },
                technical_consultant: { assigneeId: null, writtenPermission: false, issuedDay: null },
                technical_supervisor: { assigneeId: null, writtenPermission: false, issuedDay: null },
                general_supervisor: { assigneeId: null, writtenPermission: false, issuedDay: null },
                qc_designee: { assigneeId: null, writtenPermission: false, issuedDay: null }
            };
        }
        let delegationState = createDefaultDelegationState();
        let delegationFeedback = null;
        let pendingDelegationApproval = null;
        const STAFF_NAME_POOLS = [
            {
                group: 'east_asian',
                female: ['Mei', 'Ji-yeon', 'Hana', 'Linh', 'Yuki', 'Soo-jin', 'Wei', 'Min-ji', 'Haruka', 'Trang'],
                male: ['Kenji', 'Min-ho', 'Chen', 'Hiroshi', 'Tuan', 'Jae-won', 'Jun', 'Koji', 'Duc', 'Bo'],
                neutral: ['Sora', 'Ren', 'Kai', 'Anh', 'Haneul'],
                last: ['Chen', 'Kim', 'Tanaka', 'Nguyen', 'Park', 'Wang', 'Sato', 'Tran', 'Lin', 'Cho', 'Yamamoto', 'Le'],
                skins: ['porcelain', 'fair', 'warm', 'olive'],
                hairColors: ['black', 'black', 'dark_brown'],
                femaleHair: ['bob', 'long', 'ponytail', 'bun', 'side_part'],
                maleHair: ['short', 'side_part', 'spiky', 'short']
            },
            {
                group: 'south_asian',
                female: ['Priya', 'Ananya', 'Nadia', 'Kavita', 'Aisha', 'Meera', 'Deepa', 'Sana', 'Divya', 'Farah'],
                male: ['Arjun', 'Rohan', 'Tariq', 'Vikram', 'Sanjay', 'Bilal', 'Nikhil', 'Rajesh', 'Imran', 'Dev'],
                neutral: ['Kiran', 'Ari', 'Noor', 'Devan'],
                last: ['Patel', 'Sharma', 'Khan', 'Nair', 'Singh', 'Desai', 'Rao', 'Mehta', 'Choudhury', 'Iyer', 'Ahmed', 'Reddy'],
                skins: ['tan', 'olive', 'brown', 'deep'],
                hairColors: ['black', 'black', 'dark_brown'],
                femaleHair: ['long', 'bun', 'ponytail', 'bob', 'curly'],
                maleHair: ['short', 'side_part', 'curly', 'short']
            },
            {
                group: 'hispanic',
                female: ['Sofia', 'Camila', 'Elena', 'Valeria', 'Lucia', 'Gabriela', 'Marisol', 'Carmen', 'Isabella', 'Rosa'],
                male: ['Mateo', 'Diego', 'Carlos', 'Javier', 'Alejandro', 'Luis', 'Rafael', 'Miguel', 'Andres', 'Hector'],
                neutral: ['Cruz', 'Ariel', 'Gael', 'Sol'],
                last: ['Garcia', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Ramirez', 'Torres', 'Morales', 'Castillo', 'Vargas', 'Reyes'],
                skins: ['fair', 'warm', 'tan', 'olive', 'brown'],
                hairColors: ['black', 'dark_brown', 'dark_brown', 'brown'],
                femaleHair: ['long', 'ponytail', 'bun', 'bob', 'curly'],
                maleHair: ['short', 'side_part', 'curly', 'spiky']
            },
            {
                group: 'african_diaspora',
                female: ['Amara', 'Nia', 'Zuri', 'Tasha', 'Simone', 'Aaliyah', 'Kendra', 'Imani', 'Chidinma', 'Maya'],
                male: ['Marcus', 'Darius', 'Kwame', 'Malik', 'Devon', 'Isaiah', 'Tunde', 'Andre', 'Caleb', 'Jalen'],
                neutral: ['Jordan', 'Kendall', 'Taylor', 'Avery', 'Morgan'],
                last: ['Washington', 'Okafor', 'Brooks', 'Mensah', 'Robinson', 'Baptiste', 'Coleman', 'Adeyemi', 'Jenkins', 'Pierre', 'Banks', 'Freeman'],
                skins: ['tan', 'brown', 'brown', 'deep', 'deep'],
                hairColors: ['black', 'black', 'dark_brown'],
                femaleHair: ['curly', 'curly', 'bun', 'ponytail', 'bob', 'long'],
                maleHair: ['curly', 'short', 'bald', 'short', 'curly']
            },
            {
                group: 'middle_eastern',
                female: ['Layla', 'Yasmin', 'Samira', 'Dina', 'Salma', 'Rania', 'Mariam', 'Huda'],
                male: ['Omar', 'Karim', 'Youssef', 'Samir', 'Rami', 'Zaid', 'Hassan', 'Nabil'],
                neutral: ['Nour', 'Rayan', 'Sami'],
                last: ['Haddad', 'Mansour', 'Farah', 'Khoury', 'Nassar', 'Al-Mansoor', 'Saleh', 'Boulos', 'Darwish'],
                skins: ['fair', 'warm', 'tan', 'olive', 'brown'],
                hairColors: ['black', 'dark_brown', 'brown'],
                femaleHair: ['long', 'bun', 'ponytail', 'bob', 'curly'],
                maleHair: ['short', 'side_part', 'curly', 'short']
            },
            {
                group: 'european_na',
                female: ['Hannah', 'Claire', 'Katarina', 'Rachel', 'Emily', 'Nora', 'Olivia', 'Freya', 'Megan', 'Giulia', 'Tessa', 'Natasha'],
                male: ['Liam', 'Nathan', 'Owen', 'Lukas', 'Ethan', 'Patrick', 'Marco', 'Daniel', 'Tomasz', 'Samuel', 'Ben', 'Henrik'],
                neutral: ['Alex', 'Casey', 'Quinn', 'Riley', 'Sam', 'Jamie', 'Rowan'],
                last: ['Anderson', 'O’Connor', 'Kowalski', 'Miller', 'Rossi', 'Novak', 'Sullivan', 'Bennett', 'Lindqvist', 'Campbell', 'Fischer', 'Murphy', 'Reed'],
                skins: ['porcelain', 'fair', 'warm', 'olive'],
                hairColors: ['dark_brown', 'brown', 'auburn', 'ginger', 'blonde', 'black', 'silver'],
                femaleHair: ['long', 'bob', 'ponytail', 'bun', 'side_part', 'curly'],
                maleHair: ['short', 'side_part', 'spiky', 'curly', 'bald']
            }
        ];

        function pickRandomFrom(list) {
            return list[Math.floor(Math.random() * list.length)];
        }

        function generateStaffIdentity(roleId, existingNames = new Set()) {
            const roleShirts = {
                mla: ['sky', 'emerald'],
                mlt: ['navy', 'sky'],
                mls: ['emerald', 'purple', 'navy'],
                lead_tech: ['gold', 'emerald'],
                lis_specialist: ['navy', 'sky'],
                qa_officer: ['purple', 'navy'],
                clinician_hematology: ['crimson', 'navy', 'purple'],
                vendor_diagnostics: ['navy', 'sky', 'gold']
            };
            const headShapes = ['oval', 'round', 'square', 'heart', 'long'];
            const profGlasses = ['none', 'none', 'none', 'round', 'square', 'safety'];
            const maleBeards = ['none', 'none', 'none', 'stubble', 'stubble', 'goatee', 'full_beard', 'mustache'];
            const femaleEarrings = ['none', 'none', 'studs', 'hoops', 'silver_drops', 'gem_studs'];

            let pool = pickRandomFrom(STAFF_NAME_POOLS);
            let gender = Math.random() < 0.46 ? 'female' : Math.random() < 0.90 ? 'male' : 'neutral';
            let fullName = '';
            for (let attempt = 0; attempt < 24; attempt++) {
                pool = pickRandomFrom(STAFF_NAME_POOLS);
                gender = Math.random() < 0.46 ? 'female' : Math.random() < 0.90 ? 'male' : 'neutral';
                const firstList = pool[gender] || pool.female;
                const candidateName = `${pickRandomFrom(firstList)} ${pickRandomFrom(pool.last)}`;
                if (!existingNames.has(candidateName)) {
                    fullName = candidateName;
                    break;
                }
            }
            if (!fullName) {
                const firstList = pool[gender] || pool.female;
                fullName = `${pickRandomFrom(firstList)} ${pickRandomFrom(pool.last)}`;
            }

            const neutralHair = ['short', 'side_part', 'bob', 'curly', 'bun', 'ponytail'];
            const hairStyle = gender === 'female'
                ? pickRandomFrom(pool.femaleHair)
                : gender === 'male'
                    ? pickRandomFrom(pool.maleHair)
                    : pickRandomFrom(neutralHair);

            const beard = gender === 'male'
                ? pickRandomFrom(maleBeards)
                : gender === 'neutral'
                    ? (Math.random() < 0.14 ? 'stubble' : 'none')
                    : 'none';

            const earrings = gender === 'female'
                ? pickRandomFrom(femaleEarrings)
                : gender === 'neutral'
                    ? (Math.random() < 0.25 ? 'studs' : 'none')
                    : (Math.random() < 0.08 ? 'studs' : 'none');

            // Professional clinical lab headwear only: mostly no hat, occasional scrub cap for lab staff (never silly hats)
            const noHatRoles = roleId === 'clinician_hematology' || roleId === 'vendor_diagnostics';
            const hat = !noHatRoles && Math.random() < 0.12 ? 'scrub_cap' : 'none';

            const avatar = {
                gender,
                skin: pickRandomFrom(pool.skins),
                headShape: pickRandomFrom(headShapes),
                hairStyle,
                hairColor: pickRandomFrom(pool.hairColors),
                shirtColor: pickRandomFrom(roleShirts[roleId] || ['sky', 'navy', 'emerald']),
                glasses: pickRandomFrom(profGlasses),
                beard,
                earrings,
                hat
            };
            return { name: fullName, gender, avatar };
        }

        function getPersonnelDisplayName(member) {
            if (!member) return 'Unknown Staff';
            if (member.playerRole) return 'Medical Director (You)';
            return member.name || member.title;
        }

        function getPersonnelFirstName(member) {
            if (!member) return '';
            if (member.playerRole) return 'Director';
            return (member.name || '').split(/\s+/)[0] || getPersonnelShortLabel(member);
        }

        function getPersonnelAvatarHtml(member) {
            if (!member) return personnelRoleSprite('mls');
            if (member.playerRole || member.roleId === 'medical_director') {
                return personnelRoleSprite('medical_director');
            }
            if (member.avatar && window.labCloud && typeof window.labCloud.renderStaffAvatarSvg === 'function') {
                return `<div class="personnel-role-sprite staff-custom-avatar" aria-hidden="true">${window.labCloud.renderStaffAvatarSvg(member.avatar, 'pixel-avatar-svg', `${getPersonnelDisplayName(member)} avatar`)}</div>`;
            }
            return personnelRoleSprite(member.roleId);
        }

        function personnelRoleSprite(roleId) {
            if (roleId === 'medical_director' && window.labCloud && typeof window.labCloud.getDirectorAvatarSvg === 'function') {
                return `<div class="personnel-role-sprite director-custom-avatar" aria-hidden="true">${window.labCloud.getDirectorAvatarSvg('pixel-avatar-svg')}</div>`;
            }
            const roleDetails = {
                mla: { shirt: '#22d3ee', hair: '#713f12', accessory: '<rect x="43" y="33" width="6" height="15" fill="#f8fafc"/><rect x="44" y="35" width="4" height="4" fill="#fb7185"/><rect x="44" y="42" width="4" height="3" fill="#7dd3fc"/><rect x="12" y="39" width="6" height="8" fill="#67e8f9"/>' },
                mlt: { shirt: '#1e40af', hair: '#3f2a1d', accessory: '<path d="M29 27v7l5 4 5-4v-7" fill="none" stroke="#38bdf8" stroke-width="2"/><rect x="44" y="35" width="8" height="10" fill="#fbbf24"/><rect x="46" y="37" width="4" height="2" fill="#7c2d12"/>' },
                mls: { shirt: '#0f766e', hair: '#292524', accessory: '<rect x="43" y="40" width="13" height="4" fill="#94a3b8"/><rect x="45" y="28" width="4" height="12" fill="#cbd5e1"/><rect x="48" y="27" width="9" height="4" fill="#cbd5e1"/><rect x="52" y="31" width="3" height="8" fill="#cbd5e1"/><rect x="45" y="37" width="11" height="3" fill="#64748b"/>' },
                lead_tech: { shirt: '#166534', hair: '#78350f', accessory: '<rect x="43" y="30" width="12" height="16" fill="#f8fafc"/><rect x="45" y="33" width="7" height="2" fill="#94a3b8"/><rect x="45" y="37" width="6" height="2" fill="#4ade80"/><path d="m45 37 2 2 3-4" fill="none" stroke="#166534" stroke-width="1.5"/><rect x="28" y="22" width="4" height="7" fill="#fbbf24"/>' },
                lis_specialist: { shirt: '#312e81', hair: '#1f2937', accessory: '<rect x="42" y="32" width="15" height="11" fill="#38bdf8"/><rect x="44" y="34" width="11" height="7" fill="#0f172a"/><rect x="46" y="36" width="3" height="2" fill="#4ade80"/><rect x="51" y="36" width="3" height="2" fill="#a78bfa"/><rect x="48" y="39" width="4" height="2" fill="#fbbf24"/><path d="M47 37v2m6-2v2m-3 0v1" stroke="#e2e8f0" stroke-width="1"/>' },
                qa_officer: { shirt: '#6b21a8', hair: '#451a03', accessory: '<rect x="42" y="30" width="13" height="17" fill="#f8fafc"/><rect x="44" y="33" width="7" height="2" fill="#94a3b8"/><rect x="44" y="37" width="7" height="2" fill="#4ade80"/><rect x="44" y="41" width="7" height="2" fill="#4ade80"/><circle cx="53" cy="44" r="5" fill="none" stroke="#c4b5fd" stroke-width="2"/><path d="m56 47 4 4" stroke="#c4b5fd" stroke-width="2"/>' },
                medical_director: { shirt: '#7c2d12', hair: '#334155', accessory: '<path d="M27 29v8l5 4 5-4v-8" fill="none" stroke="#fbbf24" stroke-width="2"/><rect x="46" y="34" width="7" height="7" fill="#fbbf24"/><rect x="48" y="36" width="3" height="3" fill="#78350f"/><rect x="29" y="40" width="4" height="5" fill="#fbbf24"/>' }
            };
            const details = roleDetails[roleId] || roleDetails.mls;
            return `<div class="personnel-role-sprite" aria-hidden="true"><svg viewBox="0 0 64 64" role="img" shape-rendering="crispEdges"><rect x="0" y="0" width="64" height="64" rx="8" fill="#0f172a"/><rect x="9" y="49" width="46" height="5" fill="#1e293b"/><rect x="23" y="8" width="18" height="5" fill="${details.hair}"/><rect x="19" y="13" width="27" height="7" fill="${details.hair}"/><rect x="20" y="19" width="24" height="13" fill="#f2c9a5"/><rect x="19" y="21" width="3" height="7" fill="${details.hair}"/><rect x="42" y="21" width="3" height="7" fill="${details.hair}"/><rect x="26" y="24" width="3" height="3" fill="#0f172a"/><rect x="36" y="24" width="3" height="3" fill="#0f172a"/><rect x="29" y="29" width="7" height="2" fill="#a44a42"/><rect x="28" y="32" width="8" height="5" fill="#e9b38c"/><rect x="19" y="36" width="27" height="16" fill="#f8fafc"/><rect x="15" y="38" width="7" height="14" fill="#f8fafc"/><rect x="43" y="38" width="7" height="14" fill="#f8fafc"/><rect x="29" y="36" width="8" height="16" fill="${details.shirt}"/><rect x="21" y="52" width="10" height="5" fill="#334155"/><rect x="35" y="52" width="10" height="5" fill="#334155"/><rect x="21" y="57" width="11" height="3" fill="#0b1220"/><rect x="34" y="57" width="12" height="3" fill="#0b1220"/><rect x="23" y="38" width="5" height="14" fill="#e2e8f0"/><rect x="38" y="38" width="5" height="14" fill="#e2e8f0"/>${details.accessory}</svg></div>`;
        }
        let personnel = [];
        let activePersonnelFolder = 'existing';
        let personnelIdCounter = 0;
        let saveTimeoutId = null;
        let isResettingGame = false;
        let currentDay = 1; let currentBudget = gameConfig.startingBudget;
        let cumulativeSendOutCount = 0; let cumulativeSendOutCost = 0;
        let activeWaivedTestingDays = 0; let activeNonWaivedTestingDays = 0;
        const complianceState = {
            certificate: null,
            certificationPath: null,
            complexity: null,
            agency: null,
            inspectionTimer: 90,
            cliaId: null,
            capApplicationDeadlineDay: null,
            capApplicationSubmittedDay: null,
            capNumber: null,
            capInspectionWindowDaysRemaining: null,
            capInspectionScheduledDay: null,
            capInspectionStatus: null,
            capInspectionCycle: null,
            capLastInspectionCycle: null,
            capAccreditationDay: null,
            capNextReinspectionDueDay: null,
            capReinspectionWindowStartDay: null,
            capReinspectionScheduledDay: null,
            capReinspectionWindowDaysRemaining: null,
            capReinspectionNoticeLeadDays: null,
            capReinspectionNoticeSentDay: null,
            cmsApplication: null,
            cmsApplicationSubmittedDay: null,
            cmsSurveyWindowDaysRemaining: null,
            cmsInspectionScheduledDay: null,
            cmsAdvanceNoticeSentDay: null,
            cmsInspectionStatus: null,
            cmsInspectionCycle: null,
            cmsLastInspectionCycle: null,
            cmsCertificationDay: null,
            cmsNextReinspectionDueDay: null,
            cmsReinspectionWindowStartDay: null,
            cmsReinspectionScheduledDay: null,
            cmsReinspectionWindowDaysRemaining: null,
            ppmRenewalNoticeSentDay: null,
            ppmFinalNoticeSentDay: null,
            ppmNextVerificationDueDay: null,
            ppmLastVerificationDay: null,
            ppmVerificationNoticeDay: null,
            ppmRenewalCount: 0,
            pocTimer: null,
            deficiencies: [],
            ptEnrollment: false,
            staffQualified: true,
            testingDisabled: false,
            manualDiffEnabled: false,
            permanentActions: []
        };

        const hematologyIfuHtml = `<h3 style="color:var(--accent-color); margin-top:0;">Precision Criteria</h3>
                    <ul><li>Coefficient of Variation (%CV) must be &le; 5% for all parameters.</li></ul>
                    <h3 style="color:var(--accent-color);">Accuracy Criteria</h3>
                    <ul><li>Correlation coefficient (R) must be &ge; 0.95 compared to reference method.</li></ul>
                    <h3 style="color:var(--accent-color);">AMR Criteria</h3>
                    <ul><li>Results must demonstrate linearity across the specified analytical range.</li></ul>
                    <h3 style="color:var(--accent-color);">Reference Intervals</h3>
                    <ul><li>At least 95% of healthy donor samples must fall within established normal ranges (Mean &plusmn; 2SD).</li></ul>`;

        const esrIfuHtml = `<h3 style="color:var(--accent-color); margin-top:0;">Precision Criteria (Automated ESR)</h3>
                    <ul><li>Coefficient of Variation (%CV) must be &le; 10% across normal and abnormal ESR control levels.</li></ul>
                    <h3 style="color:var(--accent-color);">Accuracy Criteria</h3>
                    <ul><li>Correlation coefficient (R) must be &ge; 0.95 compared to the reference Westergren ESR method.</li></ul>
                    <h3 style="color:var(--accent-color);">AMR Criteria</h3>
                    <ul><li>Results must demonstrate linearity across the 1–130 mm/hr analytical measurement range.</li></ul>
                    <h3 style="color:var(--accent-color);">Reference Intervals</h3>
                    <ul><li>At least 95% of healthy adult male donors must fall within 0–15 mm/hr (female 0–20 mm/hr).</li></ul>`;

        const CORE_LAB_DEPARTMENTS = [
            { id: 'hematology', label: 'Hematology', icon: '🩸', desc: 'CBCs, differentials, and cellular blood analyzers' },
            { id: 'chemistry', label: 'Chemistry', icon: '🧪', desc: 'Metabolic panels, enzymes, electrolytes, and immunoassays' },
            { id: 'urinalysis', label: 'Urinalysis', icon: '💧', desc: 'Chemical dipsticks, qualitative urine assays, and sediment review' },
            { id: 'microbiology', label: 'Microbiology', icon: '🦠', desc: 'Rapid infectious antigen screens, cultures, and molecular ID' },
            { id: 'coagulation', label: 'Coagulation', icon: '🔬', desc: 'PT/INR, aPTT, fibrinogen, and hemostasis testing' }
        ];
        const COMPLEXITY_TIERS = [
            { id: 'waived', label: 'Waived', className: 'complexity-bronze', dotClass: 'complexity-dot-bronze' },
            { id: 'moderate', label: 'Moderate', className: 'complexity-silver', dotClass: 'complexity-dot-silver' },
            { id: 'complex', label: 'High Complexity', className: 'complexity-gold', dotClass: 'complexity-dot-gold' }
        ];
        let activeShopDepartment = 'all';
        const activeShopDeptComplexity = {
            hematology: 'waived',
            chemistry: 'waived',
            urinalysis: 'waived',
            microbiology: 'waived',
            coagulation: 'waived'
        };
        let activeRosterDepartment = 'hematology';
        const activeRosterDeptComplexity = {
            hematology: 'waived',
            chemistry: 'waived',
            urinalysis: 'waived',
            microbiology: 'waived',
            coagulation: 'waived'
        };

        const instrumentCatalog = [
            {
                id: 'benchtop_poc_analyzer',
                department: 'hematology',
                complexityTier: 'waived',
                tierLabel: 'Waived · Hematology',
                name: 'Benchtop POC Hematology Analyzer',
                testLabel: 'CBC',
                revenuePerTest: 10,
                price: 15000,
                color: '#0f172a',
                w: 72,
                h: 72,
                abv: 'POC-H',
                floorLabel: 'POC Heme',
                waived: true,
                requiredComplexity: 'waived',
                machineCapacity: 20,
                dailyDemandCap: 20,
                shiftLoad: 0.45,
                staffThroughput: { mla: 20, mlt: 20, mls: 20, lead_tech: 20 },
                allowedRoles: ['mla', 'mlt', 'mls', 'lead_tech'],
                reagentCostPerTest: 0.90,
                abnormalSendOutRate: 0.25,
                manualDiffSendOutRate: 0.25,
                dailyServiceContract: 0,
                summary: 'CLIA-waived benchtop hematology analyzer for starter CBC testing (up to 20/day clinic demand cap, 45% staff shift load). High 25% abnormal send-out rate; snap waived benches next to it to share 1 MLA.',
                ifu: `<h3 style="color:var(--accent-color); margin-top:0;">CLIA-Waived Point-of-Care Hematology</h3>
                    <ul><li>Follow manufacturer instructions for use (IFU) and run built-in electronic checks.</li><li>Flagged abnormal specimens (25%) require referral send-out to a moderate/high-complexity laboratory.</li></ul>`,
                icon: `<svg viewBox="0 0 96 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="80" width="12" height="5" rx="2" fill="#334155"/><rect x="66" y="80" width="12" height="5" rx="2" fill="#334155"/><rect x="14" y="20" width="68" height="62" rx="7" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.8"/><path d="M14 27a7 7 0 0 1 7-7h54a7 7 0 0 1 7 7v5H14v-5Z" fill="#0d9488"/><rect x="20" y="24.5" width="22" height="3" rx="1.2" fill="#ccfbf1"/><circle cx="71" cy="26" r="2" fill="#4ade80"/><rect x="20" y="37" width="32" height="22" rx="3" fill="#061626" stroke="#475569" stroke-width="1.5"/><rect x="24" y="41" width="14" height="2.4" rx="1" fill="#2dd4bf"/><rect x="24" y="46" width="11" height="2.4" rx="1" fill="#38bdf8"/><rect x="24" y="51" width="16" height="2.4" rx="1" fill="#f87171"/><path d="M40 53c1.5-5 3.5-5 5-1 1-2.5 2-2.5 3.5 1" fill="none" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round"/><rect x="57" y="37" width="19" height="32" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1.4"/><line x1="66.5" y1="39" x2="66.5" y2="48" stroke="#cbd5e1" stroke-width="2"/><rect x="62" y="48" width="9" height="3.8" rx="1.2" fill="#a855f7"/><rect x="63" y="51.8" width="7" height="12" rx="1.2" fill="#dc2626"/><rect x="63.8" y="54" width="5.4" height="4.5" fill="#f8fafc" opacity="0.92"/><rect x="20" y="64" width="32" height="12" rx="2.5" fill="#cbd5e1"/><circle cx="28" cy="70" r="3.4" fill="#16a34a" stroke="#86efac" stroke-width="1"/><rect x="36" y="68" width="12" height="4" rx="1.5" fill="#0f172a"/></svg>`
            },
            {
                id: 'manual_esr_rack',
                department: 'hematology',
                complexityTier: 'waived',
                tierLabel: 'Waived · Hematology',
                name: 'Manual ESR Rack',
                testLabel: 'ESR',
                revenuePerTest: 5.50,
                price: 380,
                color: '#0f172a',
                w: 66,
                h: 66,
                abv: 'ESR-M',
                floorLabel: 'Manual ESR',
                waived: true,
                requiredComplexity: 'waived',
                machineCapacity: 12,
                dailyDemandCap: 12,
                shiftLoad: 0.20,
                staffThroughput: { mla: 12, mlt: 12, mls: 12, lead_tech: 12 },
                allowedRoles: ['mla', 'mlt', 'mls', 'lead_tech'],
                reagentCostPerTest: 0.65,
                abnormalSendOutRate: 0.05,
                manualDiffSendOutRate: 0.05,
                dailyServiceContract: 0,
                summary: 'CLIA-waived non-automated Westergren sedimentation rack & 60-minute timer ($5.50/test · 12/day lab-wide demand cap · 20% shift load). Classic hematology ESR bench that snaps next to your starter analyzer to share 1 MLA.',
                ifu: `<h3 style="color:var(--accent-color); margin-top:0;">CLIA-Waived Non-Automated ESR (42 CFR &sect;493.15)</h3>
                    <ul><li>Gently mix well-labeled whole blood specimen, fill graduated Westergren tube to the 0 mm mark free of air bubbles, and mount strictly vertical in the vibration-free rack.</li><li>Keep away from drafts, centrifuges, and direct sunlight; read the plasma-to-RBC interface at exactly 60 minutes in mm/hr. Clotted or hemolyzed specimens (5%) require redraw or referral send-out.</li></ul>`,
                icon: `<svg viewBox="0 0 96 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="76" width="76" height="10" rx="3" fill="#475569" stroke="#94a3b8" stroke-width="1.4"/><rect x="14" y="20" width="52" height="56" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/><rect x="14" y="20" width="52" height="6" rx="2" fill="#94a3b8"/><rect x="14" y="71" width="52" height="5" rx="1.5" fill="#64748b"/><line x1="17" y1="31" x2="20" y2="31" stroke="#cbd5e1" stroke-width="1"/><line x1="17" y1="40" x2="20" y2="40" stroke="#cbd5e1" stroke-width="1"/><line x1="17" y1="49" x2="20" y2="49" stroke="#cbd5e1" stroke-width="1"/><line x1="17" y1="58" x2="20" y2="58" stroke="#cbd5e1" stroke-width="1"/><line x1="17" y1="67" x2="20" y2="67" stroke="#cbd5e1" stroke-width="1"/><rect x="24" y="24" width="5.5" height="48" rx="2" fill="#fde68a" stroke="#cbd5e1" stroke-width="0.9"/><rect x="24.5" y="34" width="4.5" height="37.5" rx="1" fill="#dc2626"/><rect x="35" y="24" width="5.5" height="48" rx="2" fill="#fde68a" stroke="#cbd5e1" stroke-width="0.9"/><rect x="35.5" y="45" width="4.5" height="26.5" rx="1" fill="#dc2626"/><rect x="46" y="24" width="5.5" height="48" rx="2" fill="#fde68a" stroke="#cbd5e1" stroke-width="0.9"/><rect x="46.5" y="54" width="4.5" height="17.5" rx="1" fill="#dc2626"/><rect x="57" y="24" width="5.5" height="48" rx="2" fill="#fde68a" stroke="#cbd5e1" stroke-width="0.9"/><rect x="57.5" y="38" width="4.5" height="33.5" rx="1" fill="#dc2626"/><rect x="70" y="28" width="18" height="32" rx="3.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/><rect x="72" y="32" width="14" height="12" rx="1.5" fill="#061626"/><text x="79" y="40.5" text-anchor="middle" font-family="Courier New, monospace" font-size="6.2" font-weight="700" fill="#4ade80">60m</text><circle cx="79" cy="52" r="3.5" fill="#ef4444" stroke="#fca5a5" stroke-width="1"/></svg>`
            },
            {
                id: 'urine_hcg_station',
                department: 'urinalysis',
                complexityTier: 'waived',
                tierLabel: 'Waived · Urinalysis',
                name: 'Waived Urine Pregnancy Test Bench',
                testLabel: 'Urine hCG',
                revenuePerTest: 8.61,
                price: 500,
                color: '#0f172a',
                w: 66,
                h: 66,
                abv: 'hCG',
                floorLabel: 'Urine hCG',
                waived: true,
                requiredComplexity: 'waived',
                machineCapacity: 10,
                dailyDemandCap: 10,
                shiftLoad: 0.20,
                staffThroughput: { mla: 10, mlt: 10, mls: 10, lead_tech: 10 },
                allowedRoles: ['mla', 'mlt', 'mls', 'lead_tech'],
                reagentCostPerTest: 0.60,
                abnormalSendOutRate: 0.03,
                manualDiffSendOutRate: 0.03,
                dailyServiceContract: 0,
                summary: 'CLIA-waived qualitative urine hCG cassette station ($8.61/test · 10/day lab-wide demand cap · 20% shift load). Snap next to your starter analyzer to share 1 MLA’s shift.',
                ifu: `<h3 style="color:var(--accent-color); margin-top:0;">CLIA-Waived Qualitative Urine hCG</h3>
                    <ul><li>Dispense 3 drops of urine into the cassette sample well, start the 3-minute timer, and confirm the internal procedural Control (C) line appears.</li><li>Run external positive &amp; negative controls with each new lot/shipment. Rare equivocal/quantitative requests (3%) reflex to serum β-hCG send-out.</li></ul>`,
                icon: `<svg viewBox="0 0 96 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="16" width="76" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.8"/><path d="M10 24a8 8 0 0 1 8-8h60a8 8 0 0 1 8 8v5H10v-5Z" fill="#db2777"/><rect x="16" y="21" width="24" height="3" rx="1.2" fill="#fce7f3"/><circle cx="75" cy="22.5" r="2" fill="#4ade80"/><rect x="16" y="34" width="22" height="40" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/><circle cx="27" cy="43" r="4" fill="#fde047" stroke="#ca8a04" stroke-width="1.2"/><rect x="21" y="51" width="12" height="17" rx="2" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/><line x1="23" y1="56" x2="31" y2="56" stroke="#ec4899" stroke-width="2.2"/><line x1="23" y1="62" x2="31" y2="62" stroke="#ec4899" stroke-width="2.2"/><rect x="43" y="34" width="37" height="19" rx="3.5" fill="#0f172a" stroke="#475569" stroke-width="1.4"/><text x="61.5" y="47" text-anchor="middle" font-family="Courier New, monospace" font-size="11" font-weight="700" fill="#4ade80">03:00</text><rect x="45" y="58" width="16" height="17" rx="2.5" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/><rect x="44" y="55" width="18" height="4" rx="1.5" fill="#f97316"/><path d="M67 73l9-14 3 2-9 14-3-2Z" fill="#cbd5e1" stroke="#475569" stroke-width="1"/><circle cx="77" cy="59" r="3.2" fill="#38bdf8"/></svg>`
            },
            {
                id: 'urinalysis_dipstick_station',
                department: 'urinalysis',
                complexityTier: 'waived',
                tierLabel: 'Waived · Urinalysis',
                name: 'Waived Urinalysis Dipstick Bench',
                testLabel: 'UA Dipstick',
                revenuePerTest: 4.50,
                price: 450,
                color: '#0f172a',
                w: 66,
                h: 66,
                abv: 'UA',
                floorLabel: 'UA Dipstick',
                waived: true,
                requiredComplexity: 'waived',
                machineCapacity: 15,
                dailyDemandCap: 15,
                shiftLoad: 0.15,
                staffThroughput: { mla: 15, mlt: 15, mls: 15, lead_tech: 15 },
                allowedRoles: ['mla', 'mlt', 'mls', 'lead_tech'],
                reagentCostPerTest: 0.45,
                abnormalSendOutRate: 0.08,
                manualDiffSendOutRate: 0.08,
                dailyServiceContract: 0,
                summary: 'CLIA-waived chemical urinalysis dipstick & reflectance reader ($4.50/test · 15/day lab-wide demand cap · 15% shift load). Snap into your waived workcell to share 1 MLA.',
                ifu: `<h3 style="color:var(--accent-color); margin-top:0;">CLIA-Waived Chemical Urinalysis Dipstick</h3>
                    <ul><li>Keep reagent strip bottle tightly capped with desiccant and check expiration before dipping into well-mixed, room-temperature urine.</li><li>Read each chemical pad at the exact IFU timing (or place on the waived reflectance strip reader). Positive leukocyte/nitrite or blood flags (8%) reflex to microscopic UA/culture send-out.</li></ul>`,
                icon: `<svg viewBox="0 0 96 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="16" width="76" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.8"/><path d="M10 24a8 8 0 0 1 8-8h60a8 8 0 0 1 8 8v5H10v-5Z" fill="#d97706"/><rect x="16" y="21" width="24" height="3" rx="1.2" fill="#fef3c7"/><circle cx="75" cy="22.5" r="2" fill="#4ade80"/><rect x="16" y="35" width="20" height="39" rx="3" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/><rect x="18" y="32" width="16" height="5" rx="1.5" fill="#475569"/><rect x="20" y="42" width="12" height="5" fill="#fde047"/><rect x="20" y="49" width="12" height="5" fill="#4ade80"/><rect x="20" y="56" width="12" height="5" fill="#38bdf8"/><rect x="20" y="63" width="12" height="5" fill="#a855f7"/><rect x="42" y="34" width="38" height="22" rx="3.5" fill="#0f172a" stroke="#475569" stroke-width="1.4"/><rect x="46" y="38" width="30" height="10" rx="1.5" fill="#06202a"/><text x="61" y="46" text-anchor="middle" font-family="Courier New, monospace" font-size="8" font-weight="700" fill="#fde047">UA READY</text><rect x="47" y="50" width="28" height="3" rx="1" fill="#334155"/><rect x="44" y="61" width="34" height="9" rx="2" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/><rect x="48" y="63.5" width="4" height="4" fill="#eab308"/><rect x="54" y="63.5" width="4" height="4" fill="#22c55e"/><rect x="60" y="63.5" width="4" height="4" fill="#38bdf8"/><rect x="66" y="63.5" width="4" height="4" fill="#f97316"/><rect x="72" y="63.5" width="4" height="4" fill="#ec4899"/></svg>`
            },
            {
                id: 'rapid_strep_flu_station',
                department: 'microbiology',
                complexityTier: 'waived',
                tierLabel: 'Waived · Microbiology',
                name: 'Waived Rapid Strep / Flu Bench',
                testLabel: 'Strep / Flu',
                revenuePerTest: 14.50,
                price: 650,
                color: '#0f172a',
                w: 66,
                h: 66,
                abv: 'RESP',
                floorLabel: 'Strep / Flu',
                waived: true,
                requiredComplexity: 'waived',
                machineCapacity: 12,
                dailyDemandCap: 12,
                shiftLoad: 0.20,
                staffThroughput: { mla: 12, mlt: 12, mls: 12, lead_tech: 12 },
                allowedRoles: ['mla', 'mlt', 'mls', 'lead_tech'],
                reagentCostPerTest: 3.20,
                abnormalSendOutRate: 0.10,
                manualDiffSendOutRate: 0.10,
                dailyServiceContract: 0,
                summary: 'CLIA-waived rapid Group A Strep & Influenza A/B bench ($14.50/test · 12/day lab-wide demand cap · 20% shift load). High-margin waived respiratory testing for your starter workcell.',
                ifu: `<h3 style="color:var(--accent-color); margin-top:0;">CLIA-Waived Rapid Group A Strep &amp; Influenza A/B</h3>
                    <ul><li>Extract throat or nasopharyngeal swab in reagent tube per manufacturer IFU, dispense into the cartridge, and verify the internal Control (C) line within the exact read window.</li><li>Run external positive &amp; negative swab controls with each new kit lot/shipment. Negative pediatric Group A Strep screens and discordant flu specimens (10%) reflex to backup culture/PCR send-out.</li></ul>`,
                icon: `<svg viewBox="0 0 96 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="16" width="76" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.8"/><path d="M10 24a8 8 0 0 1 8-8h60a8 8 0 0 1 8 8v5H10v-5Z" fill="#0284c7"/><rect x="16" y="21" width="24" height="3" rx="1.2" fill="#e0f2fe"/><circle cx="75" cy="22.5" r="2" fill="#4ade80"/><rect x="15" y="34" width="38" height="24" rx="3.5" fill="#0f172a" stroke="#475569" stroke-width="1.4"/><text x="34" y="44" text-anchor="middle" font-family="Courier New, monospace" font-size="8" font-weight="700" fill="#38bdf8">GAS / FLU</text><rect x="20" y="48" width="28" height="5" rx="1.5" fill="#1e293b"/><rect x="22" y="49.5" width="10" height="2" fill="#4ade80"/><rect x="35" y="49.5" width="10" height="2" fill="#f43f5e"/><rect x="16" y="63" width="36" height="12" rx="2.5" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/><line x1="24" y1="66" x2="24" y2="72" stroke="#0284c7" stroke-width="2.2"/><line x1="32" y1="66" x2="32" y2="72" stroke="#ef4444" stroke-width="2.2"/><line x1="40" y1="66" x2="40" y2="72" stroke="#22c55e" stroke-width="2.2"/><rect x="60" y="38" width="8" height="34" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.3"/><rect x="60" y="54" width="8" height="18" rx="2" fill="#38bdf8" opacity="0.6"/><line x1="64" y1="30" x2="64" y2="56" stroke="#f8fafc" stroke-width="2"/><circle cx="64" cy="57" r="2.5" fill="#f8fafc"/><rect x="73" y="42" width="8" height="30" rx="3" fill="#fecdd3" stroke="#e11d48" stroke-width="1.3"/><rect x="73" y="56" width="8" height="16" rx="2" fill="#fb7185" opacity="0.65"/></svg>`
            },
            {
                id: 'mid_range_analyzer',
                department: 'hematology',
                complexityTier: 'moderate',
                tierLabel: 'Moderate · Hematology',
                name: 'Mid-Range Hematology Analyzer',
                testLabel: 'CBC',
                revenuePerTest: 10,
                price: 38000,
                color: '#1e293b',
                w: 82,
                h: 82,
                abv: 'MID-H',
                floorLabel: 'Mid Heme',
                waived: false,
                requiredComplexity: 'moderate',
                supportsReagentRental: true,
                reagentRentalReqType: 'waived',
                reagentRentalMinActiveDays: 20,
                machineCapacity: 120,
                shiftLoad: 0.80,
                staffThroughput: { mlt: 85, mls: 120, lead_tech: 120 },
                allowedRoles: ['mlt', 'mls', 'lead_tech'],
                reagentCostPerTest: 1.45,
                reagentRentalCostPerTest: 2.65,
                dailyServiceContract: 18,
                reagentRentalDailyFee: 32,
                abnormalSendOutRate: 0.10,
                manualDiffSendOutRate: 0.02,
                summary: '5-part differential benchtop hematology analyzer (85–120 CBCs/day per tech, 80% shift load). Cuts abnormal send-outs to 10% (2% w/ manual diff). Available via capital purchase or $0-upfront Reagent Rental (after 20 active waived testing days).',
                ifu: hematologyIfuHtml,
                icon: `<svg viewBox="0 0 96 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="86" width="11" height="5" rx="2" fill="#334155"/><rect x="73" y="86" width="11" height="5" rx="2" fill="#334155"/><rect x="8" y="10" width="50" height="47" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><path d="M8 15a5 5 0 0 1 5-5h40a5 5 0 0 1 5 5v4H8v-4Z" fill="#0284c7"/><rect x="12" y="13" width="16" height="2.5" rx="1" fill="#e0f2fe"/><circle cx="48" cy="14.2" r="1.6" fill="#4ade80"/><circle cx="53" cy="14.2" r="1.6" fill="#38bdf8"/><rect x="12" y="22" width="30" height="29" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/><path d="M14 24h9l-9 11V24Z" fill="#ffffff" opacity="0.06"/><path d="M16 25c4 0 5 3 8 3" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-linecap="round"/><path d="M38 25c-4 0-5 3-8 3" fill="none" stroke="#ef4444" stroke-width="1.4" stroke-linecap="round"/><rect x="24" y="23" width="6" height="9" rx="1.5" fill="#94a3b8"/><rect x="25.5" y="25" width="3" height="5" fill="#e2e8f0"/><line x1="27" y1="32" x2="27" y2="39" stroke="#cbd5e1" stroke-width="1.6"/><rect x="23" y="38" width="8" height="3.2" rx="1" fill="#a855f7"/><rect x="24" y="41.2" width="6" height="8" rx="1" fill="#dc2626"/><rect x="24.5" y="42.5" width="5" height="3.2" fill="#f8fafc" opacity="0.9"/><rect x="22" y="48.5" width="10" height="2" rx="1" fill="#475569"/><rect x="45" y="22" width="9" height="29" rx="2" fill="#cbd5e1"/><circle cx="49.5" cy="27.5" r="3" fill="#16a34a" stroke="#86efac" stroke-width="1"/><rect x="47" y="33" width="5" height="2" rx="1" fill="#38bdf8"/><rect x="46.5" y="38" width="6" height="10" rx="1.5" fill="#1e293b" stroke="#64748b" stroke-width="1"/><rect x="57" y="37" width="6" height="8" rx="1" fill="#475569"/><rect x="60" y="13" width="31" height="32" rx="3.5" fill="#0f172a" stroke="#64748b" stroke-width="1.8"/><rect x="62.5" y="15.5" width="26" height="24" rx="2" fill="#061626"/><line x1="65" y1="32" x2="77" y2="32" stroke="#334155" stroke-width="1"/><line x1="65" y1="18" x2="65" y2="32" stroke="#334155" stroke-width="1"/><circle cx="67.5" cy="29.5" r="1.2" fill="#38bdf8"/><circle cx="69.5" cy="28.5" r="1.1" fill="#38bdf8"/><circle cx="68.5" cy="27" r="1" fill="#38bdf8"/><circle cx="71" cy="25.5" r="1.2" fill="#4ade80"/><circle cx="72.5" cy="26.5" r="1" fill="#4ade80"/><circle cx="73" cy="22" r="1.4" fill="#a855f7"/><circle cx="74.8" cy="23.2" r="1.2" fill="#a855f7"/><circle cx="71.5" cy="21" r="1.1" fill="#a855f7"/><circle cx="75.2" cy="20" r="1" fill="#fbbf24"/><rect x="79" y="18.5" width="8" height="1.8" rx="0.8" fill="#38bdf8"/><rect x="79" y="21.8" width="6.5" height="1.8" rx="0.8" fill="#4ade80"/><rect x="79" y="25.1" width="7.5" height="1.8" rx="0.8" fill="#f87171"/><path d="M78.5 32c1.5-5 3.5-5 5-1.5 1.2-2.5 2.5-2.5 3.8 1.5" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-linecap="round"/><rect x="64" y="35.5" width="16" height="2" rx="1" fill="#1e3a5f"/><circle cx="85" cy="36.5" r="1.5" fill="#4ade80"/><rect x="6" y="54" width="84" height="33" rx="4.5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/><rect x="6" y="54" width="84" height="4" rx="2" fill="#cbd5e1"/><rect x="11" y="59" width="74" height="23" rx="3" fill="#0f172a" stroke="#475569" stroke-width="1.2"/><rect x="13" y="76" width="70" height="3.5" rx="1" fill="#1e293b"/><rect x="17" y="67.5" width="58" height="11" rx="2" fill="#0284c7" stroke="#38bdf8" stroke-width="1"/><rect x="19" y="73.5" width="54" height="3.5" rx="1" fill="#0369a1"/><g><rect x="21" y="56.5" width="6.5" height="3.5" rx="1" fill="#a855f7"/><rect x="21.8" y="60" width="4.9" height="11" rx="1" fill="#e2e8f0" opacity="0.3"/><rect x="21.8" y="62.5" width="4.9" height="8.5" rx="0.8" fill="#dc2626"/><rect x="22.3" y="63.5" width="3.9" height="3.5" fill="#f8fafc"/><rect x="32" y="56.5" width="6.5" height="3.5" rx="1" fill="#a855f7"/><rect x="32.8" y="60" width="4.9" height="11" rx="1" fill="#e2e8f0" opacity="0.3"/><rect x="32.8" y="62" width="4.9" height="9" rx="0.8" fill="#dc2626"/><rect x="33.3" y="63.5" width="3.9" height="3.5" fill="#f8fafc"/><rect x="43" y="56.5" width="6.5" height="3.5" rx="1" fill="#a855f7"/><rect x="43.8" y="60" width="4.9" height="11" rx="1" fill="#e2e8f0" opacity="0.3"/><rect x="43.8" y="63" width="4.9" height="8" rx="0.8" fill="#dc2626"/><rect x="44.3" y="63.5" width="3.9" height="3.5" fill="#f8fafc"/><rect x="54" y="56.5" width="6.5" height="3.5" rx="1" fill="#a855f7"/><rect x="54.8" y="60" width="4.9" height="11" rx="1" fill="#e2e8f0" opacity="0.3"/><rect x="54.8" y="62.2" width="4.9" height="8.8" rx="0.8" fill="#dc2626"/><rect x="55.3" y="63.5" width="3.9" height="3.5" fill="#f8fafc"/><rect x="65" y="56.5" width="6.5" height="3.5" rx="1" fill="#a855f7"/><rect x="65.8" y="60" width="4.9" height="11" rx="1" fill="#e2e8f0" opacity="0.3"/><rect x="65.8" y="62.8" width="4.9" height="8.2" rx="0.8" fill="#dc2626"/><rect x="66.3" y="63.5" width="3.9" height="3.5" fill="#f8fafc"/></g><rect x="78" y="63" width="4.5" height="13" rx="1.5" fill="#1e293b" stroke="#475569" stroke-width="1"/><circle cx="80.2" cy="66.5" r="1.2" fill="#4ade80"/><rect x="79.2" y="70" width="2" height="4" rx="0.8" fill="#38bdf8"/></svg>`
            },
            {
                id: 'automated_esr_analyzer',
                department: 'hematology',
                complexityTier: 'moderate',
                tierLabel: 'Moderate · Hematology',
                name: 'Automated ESR Analyzer',
                testLabel: 'ESR',
                revenuePerTest: 6.00,
                price: 14500,
                color: '#1e293b',
                w: 76,
                h: 76,
                abv: 'ESR-A',
                floorLabel: 'Auto ESR',
                waived: false,
                requiredComplexity: 'moderate',
                supportsReagentRental: true,
                reagentRentalReqType: 'waived',
                reagentRentalMinActiveDays: 20,
                machineCapacity: 80,
                shiftLoad: 0.20,
                staffThroughput: { mlt: 60, mls: 80, lead_tech: 80 },
                allowedRoles: ['mlt', 'mls', 'lead_tech'],
                reagentCostPerTest: 0.85,
                reagentRentalCostPerTest: 1.55,
                dailyServiceContract: 8,
                reagentRentalDailyFee: 12,
                abnormalSendOutRate: 0.01,
                manualDiffSendOutRate: 0.01,
                summary: 'Closed-tube automated photometric ESR analyzer (60–80 ESRs/day directly from EDTA tubes, 20% shift load). Requires Moderate/High CLIA, verification, QC, PT & LIS mapping. Pairs cleanly in a workcell with your Hematology Analyzer.',
                ifu: esrIfuHtml,
                icon: `<svg viewBox="0 0 96 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="84" width="12" height="5" rx="2" fill="#334155"/><rect x="70" y="84" width="12" height="5" rx="2" fill="#334155"/><rect x="10" y="14" width="76" height="71" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.8"/><path d="M10 21a7 7 0 0 1 7-7h62a7 7 0 0 1 7 7v6H10v-6Z" fill="#0369a1"/><rect x="16" y="19" width="24" height="3.2" rx="1.2" fill="#bae6fd"/><circle cx="72" cy="20.5" r="2" fill="#4ade80"/><circle cx="78" cy="20.5" r="2" fill="#38bdf8"/><rect x="16" y="32" width="38" height="24" rx="3.5" fill="#061626" stroke="#475569" stroke-width="1.5"/><text x="35" y="43.5" text-anchor="middle" font-family="Courier New, monospace" font-size="11" font-weight="800" fill="#38bdf8">42</text><text x="35" y="52.5" text-anchor="middle" font-family="Courier New, monospace" font-size="6.8" font-weight="700" fill="#94a3b8">ESR mm/hr</text><rect x="58" y="32" width="22" height="45" rx="3.5" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/><rect x="61" y="35" width="16" height="39" rx="2" fill="#1e293b"/><rect x="62.5" y="39" width="5.5" height="3.2" rx="1" fill="#a855f7"/><rect x="63.2" y="42.2" width="4.1" height="12" rx="0.8" fill="#dc2626"/><rect x="70.5" y="39" width="5.5" height="3.2" rx="1" fill="#a855f7"/><rect x="71.2" y="42.2" width="4.1" height="12" rx="0.8" fill="#dc2626"/><rect x="62.5" y="58" width="13.5" height="12" rx="2" fill="#0284c7" opacity="0.4" stroke="#38bdf8" stroke-width="1"/><rect x="16" y="61" width="38" height="16" rx="3" fill="#cbd5e1"/><circle cx="24" cy="69" r="3.6" fill="#16a34a" stroke="#86efac" stroke-width="1"/><rect x="32" y="65.5" width="18" height="3" rx="1.2" fill="#334155"/><rect x="32" y="70.5" width="12" height="3" rx="1.2" fill="#0284c7"/></svg>`
            },
            {
                id: 'top_tier_analyzer',
                department: 'hematology',
                complexityTier: 'complex',
                tierLabel: 'High Complexity · Hematology',
                name: 'Top-Tier Hematology Analyzer',
                testLabel: 'CBC',
                revenuePerTest: 10,
                price: 125000,
                color: '#1e1b4b',
                w: 92,
                h: 86,
                abv: 'TOP-H',
                floorLabel: 'Top Heme',
                waived: false,
                requiredComplexity: 'moderate',
                supportsReagentRental: true,
                reagentRentalReqType: 'nonwaived',
                reagentRentalMinActiveDays: 60,
                machineCapacity: 350,
                shiftLoad: 0.75,
                staffThroughput: { mlt: 250, mls: 350, lead_tech: 350 },
                allowedRoles: ['mlt', 'mls', 'lead_tech'],
                reagentCostPerTest: 1.15,
                reagentRentalCostPerTest: 3.10,
                dailyServiceContract: 40,
                reagentRentalDailyFee: 55,
                abnormalSendOutRate: 0.06,
                manualDiffSendOutRate: 0.01,
                summary: 'Autoloader-boosted flagship hematology analyzer (250–350 CBCs/day per tech, 75% shift load). Available via capital purchase or $0-upfront Reagent Rental (requires 60 days of active non-waived testing).',
                ifu: hematologyIfuHtml,
                icon: `<svg viewBox="0 0 96 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="86" width="12" height="5" rx="2" fill="#334155"/><rect x="76" y="86" width="12" height="5" rx="2" fill="#334155"/><rect x="5" y="8" width="54" height="48" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/><path d="M5 13a5 5 0 0 1 5-5h44a5 5 0 0 1 5 5v5H5v-5Z" fill="#4f46e5"/><rect x="9" y="11.5" width="20" height="2.8" rx="1" fill="#e0e7ff"/><rect x="33" y="11.5" width="10" height="2.8" rx="1" fill="#fbbf24"/><circle cx="50" cy="13" r="1.7" fill="#4ade80"/><circle cx="55" cy="13" r="1.7" fill="#38bdf8"/><rect x="9" y="21" width="22" height="30" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1.4"/><line x1="20" y1="23" x2="20" y2="36" stroke="#cbd5e1" stroke-width="1.8"/><rect x="16" y="36" width="8" height="3.2" rx="1" fill="#a855f7"/><rect x="17" y="39.2" width="6" height="9" rx="1" fill="#dc2626"/><rect x="34" y="21" width="21" height="30" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1.4"/><line x1="44.5" y1="23" x2="44.5" y2="36" stroke="#cbd5e1" stroke-width="1.8"/><rect x="40.5" y="36" width="8" height="3.2" rx="1" fill="#a855f7"/><rect x="41.5" y="39.2" width="6" height="9" rx="1" fill="#dc2626"/><rect x="61" y="10" width="31" height="36" rx="3.5" fill="#0f172a" stroke="#a78bfa" stroke-width="1.8"/><rect x="63.5" y="12.5" width="26" height="27" rx="2" fill="#061626"/><circle cx="67.5" cy="27" r="1.4" fill="#38bdf8"/><circle cx="70" cy="25" r="1.4" fill="#4ade80"/><circle cx="73" cy="21" r="1.6" fill="#a855f7"/><circle cx="75.5" cy="18.5" r="1.3" fill="#fbbf24"/><rect x="79" y="16" width="8" height="2" rx="0.8" fill="#38bdf8"/><rect x="79" y="20" width="7" height="2" rx="0.8" fill="#4ade80"/><rect x="79" y="24" width="8" height="2" rx="0.8" fill="#f43f5e"/><path d="M66 34c3-5 6-5 9-1 2-3 5-3 9 1" fill="none" stroke="#a78bfa" stroke-width="1.5" stroke-linecap="round"/><rect x="4" y="54" width="88" height="33" rx="4.5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/><rect x="4" y="54" width="88" height="4" rx="2" fill="#c7d2fe"/><rect x="8" y="59" width="80" height="23" rx="3" fill="#0f172a" stroke="#475569" stroke-width="1.2"/><rect x="11" y="67.5" width="74" height="11" rx="2" fill="#4338ca" stroke="#818cf8" stroke-width="1"/><g><rect x="14" y="56.5" width="6" height="3.5" rx="1" fill="#a855f7"/><rect x="14.7" y="62.2" width="4.6" height="8.5" fill="#dc2626"/><rect x="24" y="56.5" width="6" height="3.5" rx="1" fill="#a855f7"/><rect x="24.7" y="62.2" width="4.6" height="8.5" fill="#dc2626"/><rect x="34" y="56.5" width="6" height="3.5" rx="1" fill="#a855f7"/><rect x="34.7" y="62.2" width="4.6" height="8.5" fill="#dc2626"/><rect x="44" y="56.5" width="6" height="3.5" rx="1" fill="#a855f7"/><rect x="44.7" y="62.2" width="4.6" height="8.5" fill="#dc2626"/><rect x="54" y="56.5" width="6" height="3.5" rx="1" fill="#a855f7"/><rect x="54.7" y="62.2" width="4.6" height="8.5" fill="#dc2626"/><rect x="64" y="56.5" width="6" height="3.5" rx="1" fill="#a855f7"/><rect x="64.7" y="62.2" width="4.6" height="8.5" fill="#dc2626"/><rect x="74" y="56.5" width="6" height="3.5" rx="1" fill="#a855f7"/><rect x="74.7" y="62.2" width="4.6" height="8.5" fill="#dc2626"/></g></svg>`
            }
        ];

        function getCatalogItem(catalogId) {
            const normalized = catalogId === 'hem_analyzer' ? 'mid_range_analyzer' : catalogId;
            return instrumentCatalog.find(item => item.id === normalized) || null;
        }
        function isWaivedInstrument(inst) {
            const cat = getCatalogItem(inst?.catalogId);
            return Boolean(cat?.waived);
        }
        function getInstrumentComplexityMeta(catalogOrInst) {
            const cat = catalogOrInst?.catalogId ? getCatalogItem(catalogOrInst.catalogId) : catalogOrInst;
            const tierId = cat?.complexityTier || (cat?.waived ? 'waived' : cat?.id === 'top_tier_analyzer' ? 'complex' : 'moderate');
            return COMPLEXITY_TIERS.find(t => t.id === tierId) || COMPLEXITY_TIERS[0];
        }
        const HEMATOLOGY_CLINICIAN_UNLOCK_DAYS = 30;
        const HEMATOLOGY_UPGRADE_REQUEST_DAY = 25;
        function isModerateOrHighHematologyAnalyzer(inst) {
            const cat = getCatalogItem(inst?.catalogId);
            if (!cat || cat.waived) return false;
            if (cat.requiredComplexity !== 'moderate' && cat.requiredComplexity !== 'high') return false;
            return cat.testLabel === 'CBC' || /hematology/i.test(cat.name || '');
        }
        function getHematologyClinicianUnlockInfo() {
            const modHighHeme = ownedInstruments.filter(isModerateOrHighHematologyAnalyzer);
            if (!modHighHeme.length) {
                return { unlocked: false, hasAnalyzer: false, installedDay: null, unlockDay: null, daysRemaining: null };
            }
            const earliestInstallDay = Math.min(...modHighHeme.map(inst =>
                Number.isFinite(inst.installedDay) ? inst.installedDay : currentDay
            ));
            const unlockDay = earliestInstallDay + HEMATOLOGY_CLINICIAN_UNLOCK_DAYS;
            const daysRemaining = Math.max(0, unlockDay - currentDay);
            return {
                unlocked: currentDay >= unlockDay,
                hasAnalyzer: true,
                installedDay: earliestInstallDay,
                unlockDay,
                daysRemaining
            };
        }
        function isComplexitySufficient(requiredComplexity) {
            if (requiredComplexity === 'ppm') {
                return ['ppm', 'moderate', 'high'].includes(complianceState.complexity);
            }
            const rank = { none: 0, waived: 1, ppm: 1, moderate: 2, high: 3 };
            const currentRank = rank[complianceState.complexity || 'none'] || 0;
            const reqRank = rank[requiredComplexity || 'waived'] || 1;
            return currentRank >= reqRank;
        }
        function canRoleOperateCatalog(roleId, catalogData) {
            if (!catalogData) return false;
            return (catalogData.allowedRoles || []).includes(roleId);
        }
        function formatCatalogStaffingSummary(catalogData) {
            if (!catalogData) return '';
            const roleNames = { mla: 'MLA', mlt: 'MLT', mls: 'MLS' };
            const visibleRoles = (catalogData.allowedRoles || []).filter(roleId => roleId in roleNames);
            const entries = visibleRoles.map(roleId => {
                const cap = catalogData.staffThroughput?.[roleId] ?? catalogData.machineCapacity;
                return `${roleNames[roleId]}: ${cap}/day`;
            });
            if (!visibleRoles.includes('mla')) {
                entries.push('MLA: not eligible');
            }
            return entries.join(' · ');
        }
        let pendingAcquisitionType = 'purchase';
        let pendingTurnEvents = [];
        let isMultiDayAdvancing = false;
        let highlightQcOnDetailId = null;

        function recordTurnEvent({ category = 'event', severity = 'info', title, detail = '', actionType = null, targetId = null, extraId = null }) {
            if (!title) return;
            const dedupeKey = `${category}|${title}|${targetId || ''}|${extraId || ''}`;
            const existingIdx = pendingTurnEvents.findIndex(e => e.dedupeKey === dedupeKey);
            const entry = {
                id: `evt_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`,
                dedupeKey,
                category,
                severity,
                title,
                detail,
                day: currentDay,
                actionType,
                targetId,
                extraId
            };
            if (existingIdx >= 0) pendingTurnEvents[existingIdx] = entry;
            else pendingTurnEvents.push(entry);
        }

        function updatePersonnelAlertBadge() {
            const badge = document.getElementById('personnel-alert-badge');
            if (!badge) return;
            let alertCount = 0;
            ownedInstruments.forEach(inst => {
                if (!inst.staffAssignmentId) return;
                const worker = personnel.find(m => m.id === inst.staffAssignmentId);
                if (!worker) return;
                const comp = getStaffCompetencyStatus(worker, inst.catalogId);
                if (comp.status === 'untrained' || comp.status === 'due-soon' || comp.status === 'overdue') {
                    alertCount++;
                }
            });
            badge.hidden = alertCount === 0;
            badge.textContent = String(alertCount);
        }

        function collectCompetencyNotifications() {
            ownedInstruments.forEach(inst => {
                if (!inst.staffAssignmentId) return;
                const worker = personnel.find(m => m.id === inst.staffAssignmentId);
                const cat = getCatalogItem(inst.catalogId);
                if (!worker || !cat) return;
                const comp = getStaffCompetencyStatus(worker, cat.id);
                if (comp.status === 'untrained' && inst.status === 'Online') {
                    recordTurnEvent({
                        category: 'competency',
                        severity: 'warning',
                        title: `Initial Training Needed: ${worker.title}`,
                        detail: `${worker.title} is operating ${inst.name} without signed initial analyzer training.`,
                        actionType: 'competency',
                        targetId: worker.id,
                        extraId: cat.id
                    });
                } else if (!cat.waived && Number.isFinite(comp.dueDay)) {
                    const daysLeft = comp.dueDay - currentDay;
                    if (daysLeft === 30 || daysLeft === 7 || daysLeft === 0) {
                        recordTurnEvent({
                            category: 'competency',
                            severity: daysLeft === 0 ? 'critical' : 'warning',
                            title: `${comp.nextLabel} Competency ${daysLeft === 0 ? 'Due Today' : `Due in ${daysLeft} Days`}: ${worker.title}`,
                            detail: `Complete the 6-element CLIA ${comp.nextLabel.toLowerCase()} competency assessment for ${worker.title} on ${cat.name} (due Day ${comp.dueDay}).`,
                            actionType: 'competency',
                            targetId: worker.id,
                            extraId: cat.id
                        });
                    } else if (daysLeft < 0 && (daysLeft === -1 || Math.abs(daysLeft) % 30 === 0)) {
                        recordTurnEvent({
                            category: 'competency',
                            severity: 'critical',
                            title: `${comp.nextLabel} Competency Overdue: ${worker.title}`,
                            detail: `${worker.title}'s 6-element competency on ${cat.name} was due Day ${comp.dueDay} (${Math.abs(daysLeft)} day${Math.abs(daysLeft) === 1 ? '' : 's'} overdue). Overdue competencies trigger inspection deficiencies.`,
                            actionType: 'competency',
                            targetId: worker.id,
                            extraId: cat.id
                        });
                    }
                }
            });
        }

        function showDailyNotificationSummary(rangeStartDay = null) {
            if (!pendingTurnEvents.length) return;
            const modal = document.getElementById('daily-summary-modal');
            const content = document.getElementById('daily-summary-content');
            const kicker = document.getElementById('daily-summary-kicker');
            if (!modal || !content) return;

            const items = [...pendingTurnEvents];
            pendingTurnEvents = [];

            const sevOrder = { critical: 0, warning: 1, info: 2 };
            items.sort((a, b) => (sevOrder[a.severity] ?? 2) - (sevOrder[b.severity] ?? 2));

            if (kicker) {
                kicker.textContent = rangeStartDay && rangeStartDay < currentDay
                    ? `Days ${rangeStartDay}–${currentDay} Summary · ${items.length} Notification${items.length === 1 ? '' : 's'}`
                    : `Day ${currentDay} Summary · ${items.length} Notification${items.length === 1 ? '' : 's'}`;
            }

            const renderAction = item => {
                if (item.actionType === 'troubleshoot_qc') {
                    return `<button type="button" class="summary-action-btn summary-action-critical" onclick="openTroubleshootFromSummary('${item.targetId}')">Troubleshoot</button>`;
                }
                if (item.actionType === 'competency') {
                    return `<button type="button" class="summary-action-btn summary-action-warning" onclick="openCompetencyFromSummary('${item.targetId}', '${item.extraId || ''}')">Open Competency</button>`;
                }
                if (item.actionType === 'compliance') {
                    return `<button type="button" class="summary-action-btn" onclick="closeDailySummaryModal(); openComplianceModal()">Open Compliance</button>`;
                }
                return '';
            };

            const categoryTag = cat => cat === 'qc' ? 'Lab Event · QC Alert' : cat === 'competency' ? 'Personnel Competency' : 'Turn Activity';

            content.innerHTML = `
                <div class="daily-summary-list">
                    ${items.map(item => `
                        <article class="daily-summary-card severity-${item.severity}">
                            <div class="daily-summary-card-body">
                                <span class="daily-summary-tag">${categoryTag(item.category)} · Day ${item.day}</span>
                                <h4>${item.title}</h4>
                                ${item.detail ? `<p>${item.detail}</p>` : ''}
                            </div>
                            <div class="daily-summary-card-action">${renderAction(item)}</div>
                        </article>
                    `).join('')}
                </div>
            `;
            modal.style.display = 'flex';
        }

        function closeDailySummaryModal() {
            const modal = document.getElementById('daily-summary-modal');
            if (modal) modal.style.display = 'none';
        }

        function openTroubleshootFromSummary(instId) {
            closeDailySummaryModal();
            openInstrumentDetail(instId, true);
        }

        function openCompetencyFromSummary(personnelId, catalogId) {
            closeDailySummaryModal();
            openCompetencyModal(personnelId, catalogId || null);
        }

        let ownedInstruments = []; let instrumentIdCounter = 0; let activeInstrument = null; let ghostElement = null; let isArrangeMode = false; let movingInstrumentId = null; let activeShopSegment = 'instruments';
        let verifyingInstrumentId = null; let activeStudyKey = null; let precisionRunCounter = 0; let accuracyRunCounter = 0; let referenceRunCounter = 0;
        let activeSopInstrumentId = null;
        let activeLisInstrumentId = null;
        let activeInstrumentDetailId = null;

        const requiredVerificationStudies = ['Precision', 'Accuracy', 'AMR', 'Reference'];
        const referenceIntervalProfiles = {
            male: { wbc: [4, 10], rbc: [4.5, 5.9], hgb: [13, 16.5], plt: [150, 450] },
            discordant: { wbc: [20, 40], rbc: [1, 2], hgb: [5, 8], plt: [600, 1000] }
        };
        const studyDefs = {
            Precision: { title: 'Precision Studies', samples: 20, desc: 'Run the exact same patient sample 20 consecutive times. This measures random error. We evaluate the Standard Deviation (SD) and Coefficient of Variation (%CV).' },
            Accuracy: { title: 'Accuracy Studies', samples: 40, desc: 'Run patient samples and compare them against an established reference method. Verifies correlation across a wide clinical range.' },
            AMR: { title: 'Analytical Measurement Range', samples: 5, desc: 'Run calibration materials of known concentrations from very low to very high. Proves the instrument measures linearly across the entire reportable range.' },
            Reference: { title: 'Reference Intervals', samples: 20, desc: 'Run samples from healthy, normal donors. Verifies that the manufacturer\'s suggested normal reference ranges are appropriate for your local patient population.' }
        };

        const dayDisplay = document.getElementById('day-display'); const budgetDisplay = document.getElementById('budget-display'); const netDisplay = document.getElementById('net-display');
        const shopModal = document.getElementById('shop-modal'); const catalogContainer = document.getElementById('catalog-container');
        const advanceDaysModal = document.getElementById('advance-days-modal'); const advanceDaysInput = document.getElementById('advance-days-input');
        const rosterModal = document.getElementById('roster-modal'); const rosterBody = document.getElementById('roster-body');
        const lisModal = document.getElementById('lis-modal'); const lisInstrumentLabel = document.getElementById('lis-instrument-label'); const lisComparisonBody = document.getElementById('lis-comparison-body'); const lisTestStatus = document.getElementById('lis-test-status'); const lisItNote = document.getElementById('lis-it-note'); const lisModalActions = document.getElementById('lis-modal-actions');
        const sopSignButton = document.getElementById('sop-sign-button');
        const complianceModal = document.getElementById('compliance-modal'); const complianceContent = document.getElementById('compliance-content');
        const capInspectionAlertModal = document.getElementById('cap-inspection-alert-modal'); const capInspectionResultsModal = document.getElementById('cap-inspection-results-modal'); const capInspectionResultsContent = document.getElementById('cap-inspection-results-content');
        const cmsInspectionAlertModal = document.getElementById('cms-inspection-alert-modal'); const cmsInspectionResultsModal = document.getElementById('cms-inspection-results-modal'); const cmsInspectionResultsContent = document.getElementById('cms-inspection-results-content');
        const qcModal = document.getElementById('qc-modal'); const qcModalContent = document.getElementById('qc-modal-content'); const qcModalTitle = document.getElementById('qc-modal-title');
        const labFloor = document.getElementById('lab-floor'); const arrangeBtn = document.getElementById('arrange-btn');
        const verificationView = document.getElementById('verification-view'); const verifSprite = document.getElementById('verif-sprite'); const verifName = document.getElementById('verif-name'); const studyButtonsContainer = document.getElementById('study-buttons-container');
        const studyRunnerView = document.getElementById('study-runner-view'); const runnerTableBody = document.getElementById('runner-table-body'); const runnerProgress = document.getElementById('runner-progress'); const runnerLight = document.getElementById('runner-light'); const runnerDecisions = document.getElementById('runner-decisions'); const runnerStats = document.getElementById('runner-stats'); const runnerGraphContainer = document.getElementById('runner-graph-container');

        /** --- CORE LOOP & UI --- */
        function initGame() {
            const restored = restoreGameSave();
            document.addEventListener('pointerdown', handlePersonnelPointerDown);
            document.addEventListener('pointermove', movePersonnelDragGhost);
            document.addEventListener('pointerup', handlePersonnelPointerUp);
            document.addEventListener('pointercancel', clearPersonnelDragState);
            if (restored) renderOwnedInstrumentSprites();
            else renderPersonnelFloorDock();
            ensureInitialStatChatMessage();
            updateUI();
            const saveStatus = document.getElementById('save-status');
            if (restored && saveStatus) saveStatus.textContent = 'Saved progress loaded from this browser';
            if (complianceState.capInspectionStatus === 'results-ready') openCapInspectionAlert();
            if (complianceState.cmsInspectionStatus === 'results-ready') openCmsInspectionAlert();
        }

        function getGameSaveSnapshot() {
            const instrumentPositions = {};
            ownedInstruments.forEach(inst => {
                const sprite = document.getElementById(inst.id);
                const x = Number.parseFloat(sprite?.style.left);
                const y = Number.parseFloat(sprite?.style.top);
                instrumentPositions[inst.id] = {
                    x: Number.isFinite(x) ? x : Number(inst.position?.x) || 0,
                    y: Number.isFinite(y) ? y : Number(inst.position?.y) || 0
                };
            });
            return {
                version: 1,
                savedAt: new Date().toISOString(),
                currentDay,
                currentBudget,
                cumulativeSendOutCount,
                cumulativeSendOutCost,
                activeWaivedTestingDays,
                activeNonWaivedTestingDays,
                complianceState,
                delegationState,
                completedClinicalConsults,
                statChatState,
                ownedInstruments,
                personnel,
                personnelIdCounter,
                instrumentIdCounter,
                instrumentPositions,
                quizState,
                quizAnswers: westgardQuizBank.map(question => ({
                    ruleSelected: question.ruleSelected ?? null,
                    ruleAnswered: Boolean(question.ruleAnswered),
                    ruleCorrect: Boolean(question.ruleCorrect),
                    followUpSelected: question.followUpSelected ?? null,
                    followUpAnswered: Boolean(question.followUpAnswered),
                    followUpCorrect: Boolean(question.followUpCorrect)
                })),
                precisionRunCounter,
                accuracyRunCounter,
                referenceRunCounter,
                analyzerResults,
                analyzerFlags,
                analyzerSex: document.getElementById('analyzer-sex')?.value || 'female'
            };
        }

        function saveGame() {
            if (isResettingGame) return false;
            if (activeInstrument && !movingInstrumentId) return false;
            const snapshot = getGameSaveSnapshot();
            try {
                localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(snapshot));
                const saveStatus = document.getElementById('save-status');
                if (saveStatus && !(window.labCloud && window.labCloud.isSignedIn())) {
                    saveStatus.textContent = `Progress saved on this browser • ${new Date().toLocaleTimeString()}`;
                }
                if (window.labCloud && typeof window.labCloud.onGameStateChanged === 'function') {
                    window.labCloud.onGameStateChanged(snapshot);
                }
                return true;
            } catch (error) {
                const saveStatus = document.getElementById('save-status');
                if (saveStatus) saveStatus.textContent = 'Save unavailable: browser storage is full or disabled';
                console.error('Unable to save simulator progress:', error);
                return false;
            }
        }

        function scheduleGameSave() {
            if (saveTimeoutId !== null) clearTimeout(saveTimeoutId);
            saveTimeoutId = setTimeout(() => {
                saveTimeoutId = null;
                saveGame();
            }, 250);
        }

        async function resetSimulator() {
            const signedIn = Boolean(window.labCloud && window.labCloud.isSignedIn());
            const confirmMsg = signedIn
                ? 'Reset your laboratory to Day 1 and erase your current lab progress? Your account stays signed in and earned achievements stay on your profile.'
                : 'Reset the simulator and permanently erase this browser’s saved progress?';
            if (!window.confirm(confirmMsg)) return;
            isResettingGame = true;
            if (saveTimeoutId !== null) {
                clearTimeout(saveTimeoutId);
                saveTimeoutId = null;
            }
            try {
                if (window.labCloud && typeof window.labCloud.handleSimulatorReset === 'function') {
                    await window.labCloud.handleSimulatorReset();
                }
                localStorage.removeItem(SAVE_STORAGE_KEY);
                window.location.reload();
            } catch (error) {
                isResettingGame = false;
                alert('Unable to reset saved progress. Check browser storage permissions and try again.');
                console.error('Unable to reset simulator progress:', error);
            }
        }

        function resetSimulatorStateInMemory() {
            currentDay = 1;
            currentBudget = gameConfig.startingBudget;
            cumulativeSendOutCount = 0;
            cumulativeSendOutCost = 0;
            activeWaivedTestingDays = 0;
            activeNonWaivedTestingDays = 0;
            pendingTurnEvents = [];
            highlightQcOnDetailId = null;
            Object.assign(complianceState, {
                certificate: null,
                certificationPath: null,
                complexity: null,
                agency: null,
                inspectionTimer: 90,
                cliaId: null,
                capApplication: null,
                capApplicationDeadlineDay: null,
                capApplicationSubmittedDay: null,
                capNumber: null,
                capInspectionWindowDaysRemaining: null,
                capInspectionScheduledDay: null,
                capInspectionStatus: null,
                capInspectionCycle: null,
                capLastInspectionCycle: null,
                capAccreditationDay: null,
                capNextReinspectionDueDay: null,
                capReinspectionWindowStartDay: null,
                capReinspectionScheduledDay: null,
                capReinspectionWindowDaysRemaining: null,
                capReinspectionNoticeLeadDays: null,
                capReinspectionNoticeSentDay: null,
                cmsApplication: null,
                cmsApplicationSubmittedDay: null,
                cmsSurveyWindowDaysRemaining: null,
                cmsInspectionScheduledDay: null,
                cmsAdvanceNoticeSentDay: null,
                cmsInspectionStatus: null,
                cmsInspectionCycle: null,
                cmsLastInspectionCycle: null,
                cmsCertificationDay: null,
                cmsNextReinspectionDueDay: null,
                cmsReinspectionWindowStartDay: null,
                cmsReinspectionScheduledDay: null,
                cmsReinspectionWindowDaysRemaining: null,
                ppmRenewalNoticeSentDay: null,
                ppmFinalNoticeSentDay: null,
                ppmNextVerificationDueDay: null,
                ppmLastVerificationDay: null,
                ppmVerificationNoticeDay: null,
                ppmRenewalCount: 0,
                pocTimer: null,
                deficiencies: [],
                ptEnrollment: false,
                staffQualified: true,
                testingDisabled: false,
                manualDiffEnabled: false,
                permanentActions: []
            });
            ownedInstruments = [];
            activeRosterDepartment = 'hematology';
            CORE_LAB_DEPARTMENTS.forEach(d => { activeRosterDeptComplexity[d.id] = 'waived'; });
            personnel = [];
            delegationState = createDefaultDelegationState();
            delegationFeedback = null;
            pendingDelegationApproval = null;
            completedClinicalConsults = [];
            activeConsultSession = null;
            statChatState = createDefaultStatChatState();
            personnelIdCounter = 0;
            instrumentIdCounter = 0;
            precisionRunCounter = 0;
            accuracyRunCounter = 0;
            referenceRunCounter = 0;
            quizState.module = 'menu';
            quizState.questionIndex = 0;
            quizState.completedModules = [];
            westgardQuizBank.forEach(question => {
                question.ruleSelected = null;
                question.ruleAnswered = false;
                question.ruleCorrect = false;
                question.followUpSelected = null;
                question.followUpAnswered = false;
                question.followUpCorrect = false;
            });
            analyzerResults = null;
            analyzerFlags = [];
            renderOwnedInstrumentSprites();
            ensureInitialStatChatMessage();
            updateUI();
        }

        function applyGameSaveSnapshot(save) {
            if (!save || save.version !== 1 || !Array.isArray(save.ownedInstruments)) return false;
            resetSimulatorStateInMemory();

            if (Number.isFinite(save.currentDay)) currentDay = Math.max(1, Math.floor(save.currentDay));
            if (Number.isFinite(save.currentBudget)) currentBudget = save.currentBudget;
            if (Number.isFinite(save.cumulativeSendOutCount)) cumulativeSendOutCount = Math.max(0, Math.floor(save.cumulativeSendOutCount));
            if (Number.isFinite(save.cumulativeSendOutCost)) cumulativeSendOutCost = Math.max(0, save.cumulativeSendOutCost);
            if (Number.isFinite(save.activeWaivedTestingDays)) activeWaivedTestingDays = Math.max(0, Math.floor(save.activeWaivedTestingDays));
            if (Number.isFinite(save.activeNonWaivedTestingDays)) activeNonWaivedTestingDays = Math.max(0, Math.floor(save.activeNonWaivedTestingDays));
            if (save.complianceState && typeof save.complianceState === 'object') Object.assign(complianceState, save.complianceState);
            complianceState.manualDiffEnabled = Boolean(complianceState.manualDiffEnabled);
            complianceState.deficiencies = Array.isArray(complianceState.deficiencies) ? complianceState.deficiencies : [];
            complianceState.permanentActions = Array.isArray(complianceState.permanentActions) ? complianceState.permanentActions : [];
            const hadDirectorLogFinding = complianceState.deficiencies.some(item => item.id === 'director-logs');
            complianceState.deficiencies = complianceState.deficiencies.filter(item => item.id !== 'director-logs');
            complianceState.permanentActions = complianceState.permanentActions.filter(action => action !== 'Director log sign-off is required at every inspection.');
            delete complianceState.directorLogsSigned;
            if (hadDirectorLogFinding && !complianceState.deficiencies.length && complianceState.pocTimer !== null) {
                if (complianceState.certificationPath === 'cap') complianceState.agency = 'CAP';
                awardGoldCertificate();
            }
            if (complianceState.certificate) {
                complianceState.cliaId ||= generateCliaId();
                complianceState.certificationPath ||= 'cms';
                complianceState.certificate.issuedDay ??= currentDay;
                complianceState.certificate.expiresDay ??= complianceState.certificate.issuedDay + 730;
                complianceState.capApplicationDeadlineDay ??= complianceState.capEligibleDay ?? (complianceState.certificationPath === 'cap' ? complianceState.certificate.issuedDay + 330 : null);
                complianceState.capApplicationSubmittedDay = Number.isFinite(complianceState.capApplicationSubmittedDay) ? complianceState.capApplicationSubmittedDay : null;
                complianceState.cmsApplicationSubmittedDay = Number.isFinite(complianceState.cmsApplicationSubmittedDay) ? complianceState.cmsApplicationSubmittedDay : null;
            }
            if (complianceState.certificationPath === 'cap' && Number.isFinite(complianceState.capApplicationSubmittedDay) && !complianceState.capNumber) {
                complianceState.capNumber = `CAP-${Math.floor(100000 + Math.random() * 900000)}`;
            }
            if (complianceState.capInspectionStatus === 'window-open' && !Number.isFinite(complianceState.capInspectionScheduledDay)) {
                const submittedDay = complianceState.capApplicationSubmittedDay ?? currentDay;
                complianceState.capInspectionScheduledDay = Math.max(currentDay, submittedDay + 90);
                complianceState.capInspectionWindowDaysRemaining = Math.max(0, complianceState.capInspectionScheduledDay - currentDay);
            }
            if (complianceState.certificationPath === 'cap' && complianceState.certificate?.grade === 'gold') {
                complianceState.capAccreditationDay ??= currentDay;
                complianceState.capNextReinspectionDueDay ??= complianceState.capAccreditationDay + 730;
                complianceState.capLastInspectionCycle ??= complianceState.capNextReinspectionDueDay > complianceState.capAccreditationDay + 730 ? 'reaccreditation' : 'initial';
                complianceState.capReinspectionWindowStartDay ??= complianceState.capNextReinspectionDueDay - 90;
                complianceState.certificate.expiresDay = complianceState.capNextReinspectionDueDay;
                if (complianceState.capInspectionStatus === 'complete' || !complianceState.capInspectionStatus) complianceState.capInspectionStatus = 'complete';
                if (currentDay >= complianceState.capReinspectionWindowStartDay && complianceState.capInspectionStatus === 'complete') beginCapReinspectionWindow();
                if (complianceState.capInspectionStatus === 'reinspection-window' && !Number.isFinite(complianceState.capReinspectionScheduledDay)) scheduleCapReinspectionDay();
                if (complianceState.capInspectionStatus === 'reinspection-window' && !Number.isFinite(complianceState.capReinspectionNoticeLeadDays)) {
                    complianceState.capReinspectionNoticeLeadDays = Math.floor(Math.random() * 14) + 1;
                }
            }
            if (complianceState.certificationPath === 'cms') {
                if (complianceState.cmsInspectionStatus === 'window-open' && !Number.isFinite(complianceState.cmsInspectionScheduledDay)) {
                    const submittedDay = complianceState.cmsApplicationSubmittedDay ?? currentDay;
                    complianceState.cmsInspectionScheduledDay = Math.max(currentDay, submittedDay + Math.floor(Math.random() * 91) + 90);
                    complianceState.cmsSurveyWindowDaysRemaining = Math.max(0, complianceState.cmsInspectionScheduledDay - currentDay);
                }
                if (complianceState.certificate?.grade === 'gold') {
                    complianceState.cmsCertificationDay ??= currentDay;
                    complianceState.cmsNextReinspectionDueDay ??= complianceState.certificate.expiresDay || (complianceState.cmsCertificationDay + 730);
                    complianceState.cmsLastInspectionCycle ??= complianceState.cmsNextReinspectionDueDay > complianceState.cmsCertificationDay + 730 ? 'recertification' : 'initial';
                    complianceState.cmsReinspectionWindowStartDay ??= complianceState.cmsNextReinspectionDueDay - 90;
                    complianceState.certificate.expiresDay = complianceState.cmsNextReinspectionDueDay;
                    if (complianceState.cmsInspectionStatus === 'complete' || !complianceState.cmsInspectionStatus) complianceState.cmsInspectionStatus = 'complete';
                    if (currentDay >= complianceState.cmsReinspectionWindowStartDay && complianceState.cmsInspectionStatus === 'complete') beginCmsReinspectionWindow();
                    if (complianceState.cmsInspectionStatus === 'reinspection-window' && !Number.isFinite(complianceState.cmsReinspectionScheduledDay)) scheduleCmsReinspectionDay();
                } else if (complianceState.pocTimer !== null && complianceState.deficiencies.length && !complianceState.cmsInspectionStatus) {
                    complianceState.cmsInspectionStatus = 'poc';
                    complianceState.cmsInspectionCycle ||= 'initial';
                }
            }
            if (complianceState.certificate?.grade === 'ppm' || complianceState.certificationPath === 'ppm') {
                complianceState.certificationPath = 'ppm';
                complianceState.complexity = 'ppm';
                complianceState.agency = 'CMS';
                const issuedDay = complianceState.certificate?.issuedDay ?? currentDay;
                complianceState.ppmLastVerificationDay ??= issuedDay;
                complianceState.ppmNextVerificationDueDay ??= issuedDay + 180;
                complianceState.ppmRenewalCount = Number.isFinite(complianceState.ppmRenewalCount) ? complianceState.ppmRenewalCount : 0;
            }
            ownedInstruments = save.ownedInstruments;
            personnel = Array.isArray(save.personnel) ? save.personnel : [];
            const usedStaffNames = new Set(personnel.map(m => m.name).filter(Boolean));
            personnel.forEach(member => {
                const role = personnelRoles.find(item => item.id === member.roleId);
                if (role && !role.playerRole && role.annualSalary) {
                    member.annualSalary = role.annualSalary;
                    member.salary = role.salary;
                }
                if (!member.name || !member.avatar) {
                    const identity = generateStaffIdentity(member.roleId, usedStaffNames);
                    member.name ||= identity.name;
                    member.avatar ||= identity.avatar;
                    usedStaffNames.add(member.name);
                }
                member.assignedInstrumentId ??= null;
                member.training = member.training && typeof member.training === 'object' ? member.training : {};
                member.competencies = member.competencies && typeof member.competencies === 'object' ? member.competencies : {};
                member.priorExperienceYears ??= role?.baseExperienceYears ?? 1;
                member.delegatedSupervisor = Boolean(member.delegatedSupervisor);
                member.delegatedDay ??= null;
            });
            delegationState = createDefaultDelegationState();
            if (save.delegationState && typeof save.delegationState === 'object') {
                Object.keys(delegationState).forEach(posId => {
                    const savedSlot = save.delegationState[posId];
                    if (savedSlot && typeof savedSlot === 'object') {
                        const validAssignee = savedSlot.assigneeId === 'player-medical-director' || personnel.some(p => p.id === savedSlot.assigneeId);
                        delegationState[posId] = {
                            assigneeId: validAssignee ? savedSlot.assigneeId : null,
                            writtenPermission: Boolean(validAssignee && savedSlot.writtenPermission),
                            issuedDay: validAssignee && Number.isFinite(savedSlot.issuedDay) ? savedSlot.issuedDay : null
                        };
                    }
                });
            } else {
                // Migrate legacy delegatedSupervisor flags into General Supervisor / Technical Consultant slots
                const legacyDelegate = personnel.find(m => m.delegatedSupervisor);
                if (legacyDelegate) {
                    delegationState.general_supervisor = { assigneeId: legacyDelegate.id, writtenPermission: true, issuedDay: legacyDelegate.delegatedDay ?? currentDay };
                    if (['lead_tech', 'mls'].includes(legacyDelegate.roleId)) {
                        delegationState.technical_consultant = { assigneeId: legacyDelegate.id, writtenPermission: true, issuedDay: legacyDelegate.delegatedDay ?? currentDay };
                    }
                }
            }
            personnelIdCounter = Number.isFinite(save.personnelIdCounter) ? save.personnelIdCounter : personnel.length;
            const legacyPtEnrollment = Boolean(complianceState.ptEnrollment);
            instrumentIdCounter = Number.isFinite(save.instrumentIdCounter) ? save.instrumentIdCounter : ownedInstruments.length;
            ownedInstruments.forEach(inst => {
                if (inst.catalogId === 'hem_analyzer') inst.catalogId = 'mid_range_analyzer';
            });
            renumberOwnedInstruments();
            ownedInstruments.forEach(inst => {
                const cat = getCatalogItem(inst.catalogId);
                inst.position = save.instrumentPositions?.[inst.id] || inst.position || { x: 0, y: 0 };
                inst.acquisitionType ??= 'purchase';
                inst.studies ||= {};
                inst.studies = Object.fromEntries(requiredVerificationStudies.map(key => [key, inst.studies[key] || 'Not Started']));
                if (cat?.waived) {
                    inst.verification = 'Waived';
                }
                inst.sopSigned ??= false;
                inst.sopSignedDay ??= null;
                inst.installedDay = Number.isFinite(inst.installedDay)
                    ? inst.installedDay
                    : (Number.isFinite(inst.verificationDate)
                        ? inst.verificationDate
                        : (Number.isFinite(inst.sopSignedDay)
                            ? inst.sopSignedDay
                            : (Number.isFinite(inst.nextMaintenanceDay) ? Math.max(1, inst.nextMaintenanceDay - 30) : currentDay)));
                inst.maintenanceLog ||= [];
                inst.nextMaintenanceDay ??= currentDay + 30;
                inst.qcEnrolled ??= ['Verified', 'Pass'].includes(inst.qc);
                inst.activeQcIssue ??= null;
                inst.ptEnrolled ??= legacyPtEnrollment;
                inst.ptEnrollmentDay ??= inst.ptEnrolled ? currentDay : null;
                inst.lisMapping ||= { signed: false, signedDay: null, attemptCount: 0, itFixed: false, rows: [], errors: [], reportFormat: 'Medical Director Approved' };
                inst.staffAssignmentId ??= null;
            });
            personnel.forEach(member => {
                if (member.assignedInstrumentId && !ownedInstruments.some(inst => inst.staffAssignmentId === member.id)) member.assignedInstrumentId = null;
            });
            ownedInstruments.forEach(inst => {
                if (inst.staffAssignmentId && !personnel.some(member => member.id === inst.staffAssignmentId)) inst.staffAssignmentId = null;
                if (!inst.staffAssignmentId) inst.status = 'Offline';
            });
            syncWorkcellClusterStaffing();
            if (save.quizState && typeof save.quizState === 'object') {
                Object.assign(quizState, save.quizState);
                quizState.completedModules = Array.isArray(save.quizState.completedModules) ? save.quizState.completedModules : [];
            }
            completedClinicalConsults = Array.isArray(save.completedClinicalConsults) ? save.completedClinicalConsults : [];
            statChatState = createDefaultStatChatState();
            if (save.statChatState && typeof save.statChatState === 'object') {
                statChatState.threads = save.statChatState.threads && typeof save.statChatState.threads === 'object' ? save.statChatState.threads : {};
                statChatState.activeThreadId = save.statChatState.activeThreadId || 'clinician_hematology';
                statChatState.completedCaseIds = Array.isArray(save.statChatState.completedCaseIds) ? save.statChatState.completedCaseIds : [...completedClinicalConsults];
                statChatState.lastIncomingDay = Number.isFinite(save.statChatState.lastIncomingDay) ? save.statChatState.lastIncomingDay : 0;
                statChatState.floorNotifThreadId = save.statChatState.floorNotifThreadId || null;
                statChatState.personas = save.statChatState.personas && typeof save.statChatState.personas === 'object' ? save.statChatState.personas : {};
            }
            ensureStatChatPersonas();
            if (!getHematologyClinicianUnlockInfo().unlocked) {
                const hemeThread = statChatState.threads?.['clinician_hematology'];
                const hasPlayerReplies = Boolean(hemeThread?.messages?.some(m => m.sender === 'me'));
                const isUpgradeRequestOnly = Boolean(
                    hemeThread &&
                    (hemeThread.activeCaseId === HEMATOLOGY_UPGRADE_REQUEST_CASE.id ||
                     hemeThread.activeCaseId === HEMATOLOGY_NEW_SERVICE_REQUEST_CASE.id ||
                     hemeThread.messages?.some(m =>
                        m.caseId === HEMATOLOGY_UPGRADE_REQUEST_CASE.id ||
                        m.caseId === HEMATOLOGY_NEW_SERVICE_REQUEST_CASE.id ||
                        m.caseTitle === HEMATOLOGY_UPGRADE_REQUEST_CASE.title ||
                        m.caseTitle === HEMATOLOGY_NEW_SERVICE_REQUEST_CASE.title))
                );
                if (hemeThread && !hasPlayerReplies && !isUpgradeRequestOnly) {
                    delete statChatState.threads['clinician_hematology'];
                    if (statChatState.floorNotifThreadId === 'clinician_hematology') {
                        statChatState.floorNotifThreadId = null;
                    }
                }
            }
            (save.quizAnswers || []).forEach((answer, index) => {
                const question = westgardQuizBank[index];
                if (question) Object.assign(question, answer);
            });
            if (Number.isFinite(save.precisionRunCounter)) precisionRunCounter = save.precisionRunCounter;
            if (Number.isFinite(save.accuracyRunCounter)) accuracyRunCounter = save.accuracyRunCounter;
            if (Number.isFinite(save.referenceRunCounter)) referenceRunCounter = save.referenceRunCounter;
            analyzerResults = save.analyzerResults && typeof save.analyzerResults === 'object' ? save.analyzerResults : null;
            analyzerFlags = Array.isArray(save.analyzerFlags) ? save.analyzerFlags : [];
            const analyzerSex = document.getElementById('analyzer-sex');
            if (analyzerSex && ['female', 'male'].includes(save.analyzerSex)) analyzerSex.value = save.analyzerSex;
            return true;
        }

        function restoreGameSave() {
            try {
                const rawSave = localStorage.getItem(SAVE_STORAGE_KEY);
                if (!rawSave) return false;
                return applyGameSaveSnapshot(JSON.parse(rawSave));
            } catch (error) {
                console.error('Unable to restore simulator progress:', error);
                return false;
            }
        }

        function loadSimulatorFromSnapshot(snapshot) {
            const ok = applyGameSaveSnapshot(snapshot);
            if (!ok) return false;
            try {
                localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(getGameSaveSnapshot()));
            } catch (error) {
                console.warn('Could not cache cloud save locally:', error);
            }
            renderOwnedInstrumentSprites();
            ensureInitialStatChatMessage();
            updateUI();
            if (complianceState.capInspectionStatus === 'results-ready') openCapInspectionAlert();
            if (complianceState.cmsInspectionStatus === 'results-ready') openCmsInspectionAlert();
            return true;
        }

        window.getGameSaveSnapshot = getGameSaveSnapshot;
        window.loadSimulatorFromSnapshot = loadSimulatorFromSnapshot;
        window.resetSimulatorStateInMemory = resetSimulatorStateInMemory;
        window.refreshPersonnelViews = () => {
            renderOwnedInstrumentSprites();
            if (document.getElementById('personnel-modal')?.style.display === 'flex') {
                renderPersonnelModal();
            }
            if (activeStaffProfileId && document.getElementById('staff-profile-modal')?.style.display === 'flex') {
                openStaffProfileModal(activeStaffProfileId);
            }
            renderStatChatFloorNotification();
        };

        function getLabFloorSafeBounds(w = 72, h = 72) {
            const floorW = labFloor?.clientWidth || 0;
            const floorH = labFloor?.clientHeight || 0;
            const card = labFloor?.querySelector('.floor-compliance-card');
            const topBlocked = card ? (card.offsetTop + card.offsetHeight + 16) : 96;
            const minX = Math.max(44, Math.ceil(w / 2) + 18);
            const maxX = Math.max(minX, floorW - Math.ceil(w / 2) - 18);
            const minY = Math.max(116, topBlocked + Math.ceil(h / 2) + 18);
            const maxY = Math.max(minY, floorH - Math.ceil(h / 2) - 62);
            return { minX, maxX, minY, maxY, valid: floorW >= 160 && floorH >= 160 };
        }

        function clampToLabFloor(x, y, w = 72, h = 72) {
            const b = getLabFloorSafeBounds(w, h);
            if (!b.valid) return { x, y };
            return {
                x: Math.round(Math.min(b.maxX, Math.max(b.minX, Number.isFinite(x) ? x : (b.minX + b.maxX) / 2))),
                y: Math.round(Math.min(b.maxY, Math.max(b.minY, Number.isFinite(y) ? y : (b.minY + b.maxY) / 2)))
            };
        }

        function isPositionInFloorBounds(x, y, w = 72, h = 72) {
            const b = getLabFloorSafeBounds(w, h);
            if (!b.valid) return true;
            return Number.isFinite(x) && Number.isFinite(y) && x >= b.minX && x <= b.maxX && y >= b.minY && y <= b.maxY;
        }

        function ensureInstrumentsInFloorBounds() {
            if (!labFloor || labFloor.clientWidth < 160 || labFloor.clientHeight < 160) return;
            let changed = false;
            ownedInstruments.forEach(inst => {
                const cat = getCatalogItem(inst.catalogId);
                if (!cat) return;
                const x = Number(inst.position?.x);
                const y = Number(inst.position?.y);
                if (isPositionInFloorBounds(x, y, cat.w, cat.h)) return;

                const others = ownedInstruments.filter(o => o.id !== inst.id);
                const collidesWithOthers = (cx, cy) => others.some(o => {
                    const oCat = getCatalogItem(o.catalogId);
                    const minSep = ((oCat?.w || 72) + cat.w) / 2 + 8;
                    return Math.hypot((Number(o.position?.x) || 0) - cx, (Number(o.position?.y) || 0) - cy) < minSep;
                });

                // Prefer an in-bounds snap anchor adjacent to the nearest existing instrument
                let rescued = null;
                const gap = 26;
                const sortedOthers = [...others].sort((a, b) =>
                    Math.hypot((Number(a.position?.x) || 0) - x, (Number(a.position?.y) || 0) - y) -
                    Math.hypot((Number(b.position?.x) || 0) - x, (Number(b.position?.y) || 0) - y)
                );
                for (const other of sortedOthers) {
                    const oCat = getCatalogItem(other.catalogId);
                    if (!oCat) continue;
                    const ox = Number(other.position?.x) || 0;
                    const oy = Number(other.position?.y) || 0;
                    if (!isPositionInFloorBounds(ox, oy, oCat.w, oCat.h)) continue;
                    const stepX = (oCat.w / 2) + (cat.w / 2) + gap;
                    const stepY = (oCat.h / 2) + (cat.h / 2) + gap;
                    const anchors = [
                        { x: ox - stepX, y: oy },
                        { x: ox, y: oy + stepY },
                        { x: ox, y: oy - stepY },
                        { x: ox + stepX, y: oy }
                    ];
                    const validAnchor = anchors.find(a => isPositionInFloorBounds(a.x, a.y, cat.w, cat.h) && !collidesWithOthers(a.x, a.y));
                    if (validAnchor) {
                        rescued = validAnchor;
                        break;
                    }
                }

                if (!rescued) {
                    const clamped = clampToLabFloor(x, y, cat.w, cat.h);
                    rescued = clamped;
                    if (collidesWithOthers(clamped.x, clamped.y)) {
                        const offsets = [[-96, 0], [0, 96], [0, -96], [-96, 96], [-180, 0], [96, 0]];
                        for (const [dx, dy] of offsets) {
                            const cand = clampToLabFloor(clamped.x + dx, clamped.y + dy, cat.w, cat.h);
                            if (!collidesWithOthers(cand.x, cand.y)) {
                                rescued = cand;
                                break;
                            }
                        }
                    }
                }

                inst.position = { x: Math.round(rescued.x), y: Math.round(rescued.y) };
                changed = true;
            });
            if (changed) scheduleGameSave();
        }

        function renderOwnedInstrumentSprites() {
            ensureInstrumentsInFloorBounds();
            syncWorkcellClusterStaffing();
            labFloor.querySelectorAll('.instrument-sprite').forEach(sprite => sprite.remove());
            labFloor.querySelectorAll('.cluster-worker-dock').forEach(dock => dock.remove());
            const clusters = getWorkcellClusters();
            const multiIds = new Set();
            clusters.forEach(c => {
                if (c.members.length > 1) c.members.forEach(m => multiIds.add(m.id));
            });

            ownedInstruments.forEach(inst => {
                const catalogData = getCatalogItem(inst.catalogId);
                if (!catalogData) return;
                const position = inst.position || { x: 0, y: 0 };
                const compMeta = getInstrumentComplexityMeta(catalogData);
                const sprite = document.createElement('div');
                sprite.id = inst.id;
                sprite.className = `instrument-sprite ${compMeta.className}${multiIds.has(inst.id) ? ' in-cluster' : ''}`;
                sprite.style.backgroundColor = catalogData.color;
                sprite.style.width = `${catalogData.w}px`;
                sprite.style.height = `${catalogData.h}px`;
                sprite.style.left = `${Number(position.x) || 0}px`;
                sprite.style.top = `${Number(position.y) || 0}px`;
                sprite.innerHTML = catalogData.icon || catalogData.abv;
                const sameModelCount = ownedInstruments.filter(o => o.catalogId === inst.catalogId).length;
                const unitMatch = inst.name.match(/\s(\d+)$/);
                const baseFloorLabel = catalogData.floorLabel || catalogData.abv || catalogData.name;
                const floorLabelText = sameModelCount > 1 && unitMatch ? `${baseFloorLabel} #${unitMatch[1]}` : baseFloorLabel;
                const nameTag = document.createElement('span');
                nameTag.className = 'instrument-floor-label';
                nameTag.textContent = floorLabelText;
                sprite.appendChild(nameTag);
                sprite.title = inst.name;
                sprite.onclick = event => handleInstrumentClick(event, inst.id);
                labFloor.appendChild(sprite);
                renderInstrumentAssignmentSlot(inst, sprite, multiIds.has(inst.id));
            });
            renderWorkcellClusterPipesAndDocks(clusters);
            renderPersonnelFloorDock();
        }

        function areInstrumentsAdjacent(a, b) {
            const catA = getCatalogItem(a.catalogId);
            const catB = getCatalogItem(b.catalogId);
            if (!catA || !catB) return false;
            const dx = (Number(a.position?.x) || 0) - (Number(b.position?.x) || 0);
            const dy = (Number(a.position?.y) || 0) - (Number(b.position?.y) || 0);
            const dist = Math.hypot(dx, dy);
            const maxLinkDist = ((catA.w + catB.w) / 2) + 46;
            return dist <= maxLinkDist;
        }

        function getWorkcellClusters() {
            const visited = new Set();
            const clusters = [];
            ownedInstruments.forEach(inst => {
                if (visited.has(inst.id)) return;
                const queue = [inst];
                visited.add(inst.id);
                const members = [];
                while (queue.length) {
                    const cur = queue.shift();
                    members.push(cur);
                    ownedInstruments.forEach(other => {
                        if (!visited.has(other.id) && areInstrumentsAdjacent(cur, other)) {
                            visited.add(other.id);
                            queue.push(other);
                        }
                    });
                }
                const edges = [];
                for (let i = 0; i < members.length; i++) {
                    for (let j = i + 1; j < members.length; j++) {
                        if (areInstrumentsAdjacent(members[i], members[j])) {
                            edges.push([members[i], members[j]]);
                        }
                    }
                }
                const xs = members.map(m => Number(m.position?.x) || 0);
                const bottomYs = members.map(m => (Number(m.position?.y) || 0) + ((getCatalogItem(m.catalogId)?.h || 72) / 2));
                const rawHubX = xs.reduce((s, v) => s + v, 0) / Math.max(members.length, 1);
                const rawHubY = Math.max(...bottomYs) + 26;
                const floorW = labFloor?.clientWidth || 0;
                const floorH = labFloor?.clientHeight || 0;
                const hubX = floorW >= 220 ? Math.min(floorW - 95, Math.max(95, rawHubX)) : rawHubX;
                const hubY = floorH >= 200 ? Math.min(floorH - 56, rawHubY) : rawHubY;
                const workerId = members.find(m => m.staffAssignmentId)?.staffAssignmentId || null;
                const totalShiftLoad = members.reduce((sum, m) => sum + (getCatalogItem(m.catalogId)?.shiftLoad ?? 0.5), 0);
                clusters.push({
                    index: clusters.length + 1,
                    hubInstrumentId: members[0].id,
                    members,
                    edges,
                    workerId,
                    hubX,
                    hubY,
                    totalShiftLoad
                });
            });
            return clusters;
        }

        function syncWorkcellClusterStaffing() {
            const clusters = getWorkcellClusters();
            const claimedWorkers = new Set();
            clusters.forEach(cluster => {
                // Find the first valid assigned worker inside this cluster
                let chosenWorker = null;
                for (const m of cluster.members) {
                    if (!m.staffAssignmentId || claimedWorkers.has(m.staffAssignmentId)) continue;
                    const staff = personnel.find(p => p.id === m.staffAssignmentId);
                    if (staff) {
                        chosenWorker = staff;
                        break;
                    }
                }
                if (chosenWorker) {
                    claimedWorkers.add(chosenWorker.id);
                    chosenWorker.assignedInstrumentId = cluster.hubInstrumentId;
                    cluster.members.forEach(m => {
                        const cat = getCatalogItem(m.catalogId);
                        if (canRoleOperateCatalog(chosenWorker.roleId, cat)) {
                            m.staffAssignmentId = chosenWorker.id;
                        } else {
                            m.staffAssignmentId = null;
                            m.status = 'Offline';
                        }
                    });
                } else {
                    cluster.members.forEach(m => {
                        m.staffAssignmentId = null;
                        m.status = 'Offline';
                    });
                }
            });
            personnel.forEach(member => {
                if (!claimedWorkers.has(member.id)) {
                    member.assignedInstrumentId = null;
                }
            });
        }

        function renderWorkcellClusterPipesAndDocks(clusters, previewSnap = null) {
            const svg = document.getElementById('lab-cluster-pipes');
            if (svg) {
                const lines = [];
                clusters.forEach(cluster => {
                    cluster.edges.forEach(([a, b]) => {
                        const x1 = Number(a.position?.x) || 0;
                        const y1 = Number(a.position?.y) || 0;
                        const x2 = Number(b.position?.x) || 0;
                        const y2 = Number(b.position?.y) || 0;
                        lines.push(`
                            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(56,189,248,0.28)" stroke-width="14" stroke-linecap="round"/>
                            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
                            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 4" stroke-linecap="round"/>
                            <circle cx="${(x1 + x2) / 2}" cy="${(y1 + y2) / 2}" r="4.5" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
                        `);
                    });
                });
                if (previewSnap) {
                    const { targetX, targetY, snapX, snapY, w, h } = previewSnap;
                    lines.push(`
                        <line x1="${targetX}" y1="${targetY}" x2="${snapX}" y2="${snapY}" stroke="#4ade80" stroke-width="4" stroke-dasharray="6 4" stroke-linecap="round"/>
                        <rect x="${snapX - w / 2}" y="${snapY - h / 2}" width="${w}" height="${h}" rx="6" fill="rgba(74,222,128,0.12)" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3"/>
                    `);
                }
                svg.innerHTML = lines.join('');
            }

            if (previewSnap) return; // Don't rebuild cluster docks on mousemove preview

            clusters.forEach(cluster => {
                if (cluster.members.length < 2) return;
                const dock = document.createElement('div');
                dock.className = 'cluster-worker-dock';
                dock.style.left = `${cluster.hubX}px`;
                dock.style.top = `${cluster.hubY}px`;

                const assignedMember = personnel.find(m => m.id === cluster.workerId);
                const loadPct = Math.round(cluster.totalShiftLoad * 100);
                const loadClass = loadPct > 100 ? 'overload' : 'ok';

                const slot = document.createElement('div');
                slot.className = `instrument-assignment-slot cluster-shared-slot${assignedMember ? ' occupied' : ''}`;
                slot.dataset.instrumentId = cluster.hubInstrumentId;
                slot.setAttribute('aria-label', 'Shared workcell staff slot');

                if (assignedMember) {
                    const worker = document.createElement('span');
                    worker.className = 'assigned-worker-sprite';
                    worker.dataset.draggablePersonnelId = assignedMember.id;
                    worker.title = `${getPersonnelDisplayName(assignedMember)} (${getPersonnelShortLabel(assignedMember)}) · Runs all ${cluster.members.length} linked machines · Drag back to dock to unassign`;
                    worker.innerHTML = getPersonnelAvatarHtml(assignedMember);
                    worker.onclick = event => event.stopPropagation();
                    slot.appendChild(worker);
                    const label = document.createElement('span');
                    label.textContent = `${getPersonnelFirstName(assignedMember)} (${getPersonnelShortLabel(assignedMember)}) · ${cluster.members.length} units`;
                    slot.appendChild(label);
                } else {
                    slot.append(`Drop 1 staff (${cluster.members.length} units)`);
                }

                const meta = document.createElement('button');
                meta.type = 'button';
                meta.className = `cluster-load-pill ${loadClass}`;
                meta.textContent = `Workcell · ${loadPct}% shift ⓘ`;
                meta.title = 'Click to see how this workcell shift percentage affects staffing and daily output';
                meta.onclick = event => {
                    event.stopPropagation();
                    openWorkcellModal(cluster.hubInstrumentId);
                };
                dock.appendChild(meta);
                dock.appendChild(slot);
                labFloor.appendChild(dock);
            });
        }

        function closeWorkcellModal() {
            const modal = document.getElementById('workcell-modal');
            if (modal) modal.style.display = 'none';
        }

        function openWorkcellModal(hubInstrumentId) {
            if (activeInstrument) return;
            const modal = document.getElementById('workcell-modal');
            const container = document.getElementById('workcell-modal-content');
            if (!modal || !container) return;

            const clusters = getWorkcellClusters();
            const cluster = clusters.find(c => c.hubInstrumentId === hubInstrumentId || c.members.some(m => m.id === hubInstrumentId));
            if (!cluster) return;

            const assignedMember = personnel.find(m => m.id === cluster.workerId);
            const fin = calculateDailyFinancials();
            const totalLoad = cluster.totalShiftLoad;
            const loadPct = Math.round(totalLoad * 100);
            const isOverloaded = loadPct > 100;
            const shiftScale = totalLoad > 1 ? (1 / totalLoad) : 1;
            const efficiencyPct = Math.round(shiftScale * 100);
            const sparePct = Math.max(0, 100 - loadPct);
            const overloadPct = Math.max(0, loadPct - 100);
            const barFillPct = Math.min(100, Math.round((loadPct / Math.max(100, loadPct)) * 100));
            const capMarkerPct = isOverloaded ? Math.round((100 / loadPct) * 100) : 100;

            let totalBaseTests = 0;
            let totalActualTests = 0;
            let totalDailyRev = 0;

            const rowsHtml = cluster.members.map(inst => {
                const cat = getCatalogItem(inst.catalogId);
                if (!cat) return '';
                const instLoadPct = Math.round((cat.shiftLoad ?? 0.5) * 100);
                const workerCap = assignedMember && canRoleOperateCatalog(assignedMember.roleId, cat)
                    ? (cat.staffThroughput?.[assignedMember.roleId] || 0)
                    : 0;
                const baseCap = assignedMember ? Math.min(cat.machineCapacity, workerCap) : cat.machineCapacity;
                const scaledCap = Math.round(baseCap * shiftScale);
                const rowFin = fin.analyzerBreakdown.find(r => r.id === inst.id);
                const actualVol = rowFin ? rowFin.volume : 0;
                const actualRev = rowFin ? rowFin.revenue : 0;
                totalBaseTests += baseCap;
                totalActualTests += actualVol;
                totalDailyRev += actualRev;

                const testLabel = cat.testLabel || 'tests';
                const statusNote = inst.status !== 'Online'
                    ? 'Offline (switch Online in workstation)'
                    : !assignedMember
                        ? 'Needs 1 staff dropped in workcell slot'
                        : !canRoleOperateCatalog(assignedMember.roleId, cat)
                            ? `${assignedMember.title} is not qualified for this tier`
                            : isOverloaded
                                ? `Scaled from ${baseCap} → ${scaledCap} ${testLabel}/day (${efficiencyPct}% speed)`
                                : `Full speed: ${scaledCap} ${testLabel}/day`;

                return `
                    <div class="workcell-unit-row">
                        <div class="workcell-unit-main">
                            <div class="workcell-unit-title">
                                <strong>${inst.name}</strong>
                                <span class="status-badge ${getBadgeClass(inst.status)}">${inst.status}</span>
                            </div>
                            <span class="budget-formula">${statusNote}</span>
                        </div>
                        <div class="workcell-unit-metrics">
                            <span class="workcell-share-chip">${instLoadPct}% shift</span>
                            <strong class="${actualVol > 0 ? 'net-positive' : 'budget-zero'}">${actualVol} ${testLabel}/day</strong>
                            <button type="button" class="personnel-inline-link" onclick="closeWorkcellModal(); openInstrumentDetail('${inst.id}')">Workstation ▸</button>
                        </div>
                    </div>`;
            }).join('');

            const calloutHtml = isOverloaded
                ? `<div class="workcell-callout overloaded">
                        <strong>Overloaded by ${overloadPct}% — Throughput Scaled to ${efficiencyPct}%</strong>
                        <p>One worker is stretched across <strong>${loadPct}%</strong> of a shift, so every machine in this workcell runs at <strong>${efficiencyPct}%</strong> speed (<code>100% ÷ ${loadPct}%</code>). Use <strong>Arrange Instruments</strong> to drag a bench away onto its own worker if you want full 100% output.</p>
                   </div>`
                : `<div class="workcell-callout healthy">
                        <strong>Running at 100% Full Speed — ${sparePct}% Spare Shift Capacity</strong>
                        <p>One ${assignedMember ? `<strong>${assignedMember.title}</strong>` : 'assigned worker'} comfortably operates all <strong>${cluster.members.length}</strong> linked benches at full daily throughput with <strong>no slowdown</strong> and only <strong>1 daily salary</strong>. You can snap up to <strong>${sparePct}%</strong> more shift load into this workcell before any slowdown begins.</p>
                   </div>`;

            container.innerHTML = `
                <div class="scoreboard-summary">
                    <div class="scoreboard-kpi"><span>Linked Benches</span><strong>${cluster.members.length} units</strong></div>
                    <div class="scoreboard-kpi"><span>Shared Worker</span><strong>${assignedMember ? getPersonnelShortLabel(assignedMember) : 'Unassigned'}</strong></div>
                    <div class="scoreboard-kpi"><span>Shift Load</span><strong style="color:${isOverloaded ? 'var(--warning-color)' : 'var(--accent-color)'}">${loadPct}%</strong></div>
                    <div class="scoreboard-kpi"><span>Machine Speed</span><strong style="color:${isOverloaded ? 'var(--warning-color)' : 'var(--positive-color)'}">${efficiencyPct}%</strong></div>
                </div>

                <div class="compliance-section">
                    <div class="compliance-status" style="margin-bottom:8px;">
                        <h3 style="margin:0;">Shift Capacity Meter</h3>
                        <span class="budget-rate-pill">${loadPct}% / 100% shift</span>
                    </div>
                    <div class="workcell-bar-wrap">
                        <div class="workcell-bar-track">
                            <div class="workcell-bar-fill ${isOverloaded ? 'overload' : 'ok'}" style="width:${isOverloaded ? barFillPct : Math.min(100, loadPct)}%"></div>
                            ${isOverloaded ? `<div class="workcell-bar-marker" style="left:${capMarkerPct}%" title="100% single-shift threshold"><span>100%</span></div>` : ''}
                        </div>
                    </div>
                    ${calloutHtml}
                </div>

                <div class="compliance-section">
                    <h3>Linked Instruments in This Workcell</h3>
                    <div class="workcell-unit-list">${rowsHtml}</div>
                    <div class="budget-subtotal-row">
                        <span>Workcell Active Output (${totalActualTests} tests/day${assignedMember && isOverloaded ? ` vs ${totalBaseTests} full capacity` : ''})</span>
                        <strong class="${totalDailyRev > 0 ? 'net-positive' : 'budget-zero'}">+$${totalDailyRev.toFixed(2)} / day</strong>
                    </div>
                </div>

                <div class="compliance-section">
                    <h3>How Workcell Shift Percentages Work</h3>
                    <ul class="sendout-tier-list">
                        <li><strong>100% or under:</strong> One shared staff member runs every linked bench at <strong>100% full speed</strong>, letting you add tests without hiring another full-time employee.</li>
                        <li><strong>Over 100%:</strong> The worker is split too thin, so each linked machine's daily volume scales down proportionally (<code>100% ÷ shift load</code>).</li>
                        <li><strong>How to reorganize:</strong> Click <strong>Arrange Instruments</strong> in the sidebar to snap additional benches into the pipes or drag a bench apart to give it its own worker slot.</li>
                    </ul>
                </div>

                <div class="cap-form-actions">
                    <button class="quiz-back-btn" onclick="closeWorkcellModal()">Close</button>
                </div>
            `;
            modal.style.display = 'flex';
        }

        function computeSnapCandidate(rawX, rawY, catalogData, excludeId = null) {
            const gap = 26;
            const snapRadius = 78;
            let best = null;
            const candidates = ownedInstruments.filter(inst => inst.id !== excludeId);

            candidates.forEach(other => {
                const otherCat = getCatalogItem(other.catalogId);
                if (!otherCat) return;
                const ox = Number(other.position?.x) || 0;
                const oy = Number(other.position?.y) || 0;
                const stepX = (otherCat.w / 2) + (catalogData.w / 2) + gap;
                const stepY = (otherCat.h / 2) + (catalogData.h / 2) + gap;
                const diagX = Math.round(stepX * 0.78);
                const diagY = Math.round(stepY * 0.78);

                const anchors = [
                    { x: ox + stepX, y: oy },
                    { x: ox - stepX, y: oy },
                    { x: ox, y: oy + stepY },
                    { x: ox, y: oy - stepY },
                    { x: ox + diagX, y: oy + diagY },
                    { x: ox - diagX, y: oy + diagY },
                    { x: ox + diagX, y: oy - diagY },
                    { x: ox - diagX, y: oy - diagY }
                ];

                anchors.forEach(anchor => {
                    // Reject anchors outside the visible lab floor safe bounds
                    if (!isPositionInFloorBounds(anchor.x, anchor.y, catalogData.w, catalogData.h)) return;
                    // Reject anchors that overlap any other placed instrument
                    const collides = candidates.some(c => {
                        if (c.id === other.id) return false;
                        const cCat = getCatalogItem(c.catalogId);
                        const minSep = ((cCat?.w || 72) + catalogData.w) / 2 + 8;
                        return Math.hypot((Number(c.position?.x) || 0) - anchor.x, (Number(c.position?.y) || 0) - anchor.y) < minSep;
                    });
                    if (collides) return;
                    const dist = Math.hypot(rawX - anchor.x, rawY - anchor.y);
                    if (dist <= snapRadius && (!best || dist < best.dist)) {
                        best = {
                            dist,
                            snapX: anchor.x,
                            snapY: anchor.y,
                            targetX: ox,
                            targetY: oy,
                            targetInst: other,
                            w: catalogData.w,
                            h: catalogData.h
                        };
                    }
                });
            });
            return best;
        }
        function renumberOwnedInstruments() {
            const countsByCatalogId = new Map();
            ownedInstruments.forEach(inst => {
                const catalogData = getCatalogItem(inst.catalogId);
                if (!catalogData) return;
                const number = (countsByCatalogId.get(inst.catalogId) || 0) + 1;
                countsByCatalogId.set(inst.catalogId, number);
                inst.name = `${catalogData.name} ${number}`;
            });
        }
        function getDailyPersonnelPayroll() {
            return Math.round(personnel.reduce((total, member) => total + Math.round((Number(member.salary) || 0) * 100) / 100, 0) * 100) / 100;
        }
        function openInstrumentDetail(instId, highlightQc = false) {
            const inst = ownedInstruments.find(item => item.id === instId);
            const catalogData = getCatalogItem(inst?.catalogId);
            if (!inst || !catalogData) return;
            activeInstrumentDetailId = instId;
            highlightQcOnDetailId = highlightQc ? instId : null;
            inst.maintenanceLog ||= [];
            const waived = Boolean(catalogData.waived);
            const compMeta = getInstrumentComplexityMeta(catalogData);
            const hasQcIssue = Boolean(inst.activeQcIssue && !inst.activeQcIssue.resolved);
            const rentalTag = inst.acquisitionType === 'reagent_rental' ? ' · Reagent Rental' : '';
            document.getElementById('instrument-detail-title').textContent = inst.name;
            document.getElementById('instrument-detail-model').innerHTML = `${escapeStatChatHtml(catalogData.tierLabel || catalogData.abv)} · Max ${catalogData.machineCapacity}/day${rentalTag} <span class="complexity-pill ${compMeta.className}">${compMeta.label}</span>`;
            const detailGraphic = document.getElementById('instrument-detail-graphic');
            detailGraphic.innerHTML = catalogData.icon || `<strong>${catalogData.abv}</strong>`;
            detailGraphic.className = `instrument-detail-graphic ${compMeta.className}`;
            const detailCard = document.querySelector('#instrument-detail-modal .instrument-detail-content');
            if (detailCard) {
                detailCard.classList.remove('complexity-bronze', 'complexity-silver', 'complexity-gold');
                detailCard.classList.add(compMeta.className);
            }
            const status = document.getElementById('instrument-detail-status');
            status.textContent = inst.status;
            status.className = `status-badge ${getBadgeClass(inst.status)}`;
            const assignedWorker = personnel.find(member => member.id === inst.staffAssignmentId);
            const onlineToggle = document.getElementById('instrument-online-toggle');
            onlineToggle.setAttribute('aria-checked', String(inst.status === 'Online'));
            onlineToggle.disabled = inst.status !== 'Online' && !assignedWorker;
            const readinessWarnings = [];
            if (hasQcIssue) readinessWarnings.push(`ACTIVE QC FAILURE (${inst.activeQcIssue.ruleLabel} on ${inst.activeQcIssue.analyteLabel}): Click the highlighted Quality Control card below to inspect the graph and troubleshoot.`);
            if (!complianceState.certificate) readinessWarnings.push('File CMS-116 in Compliance to obtain a CLIA certificate before billing patient tests.');
            if (!waived) {
                if (!inst.qcEnrolled) readinessWarnings.push('QC is not performing.');
                if (!inst.ptEnrolled) readinessWarnings.push('PT enrollment is not active.');
                if (!isInstrumentVerified(inst)) readinessWarnings.push('Method verification is incomplete.');
                if (!inst.sopSigned) readinessWarnings.push('SOP awaiting Medical Director sign-off.');
                if (!inst.lisMapping?.signed) readinessWarnings.push('LIS mapping is not verified.');
            }
            if (assignedWorker) {
                const comp = getStaffCompetencyStatus(assignedWorker, inst.catalogId);
                if (comp.status === 'untrained') readinessWarnings.push(`${assignedWorker.title} needs initial analyzer training sign-off.`);
                else if (comp.status === 'overdue') readinessWarnings.push(`${assignedWorker.title} has an overdue ${comp.nextLabel} competency assessment.`);
            }
            const warningBox = document.getElementById('instrument-readiness-warning');
            warningBox.hidden = readinessWarnings.length === 0;
            warningBox.textContent = readinessWarnings.length ? `Readiness notice: ${readinessWarnings.join(' ')}` : '';
            const workerThroughput = assignedWorker ? (catalogData.staffThroughput?.[assignedWorker.roleId] || 0) : 0;
            const clusters = getWorkcellClusters();
            const instCluster = clusters.find(c => c.members.some(m => m.id === inst.id));
            const isClustered = Boolean(instCluster && instCluster.members.length > 1);
            const clusterLoadPct = instCluster ? Math.round(instCluster.totalShiftLoad * 100) : Math.round((catalogData.shiftLoad ?? 0.5) * 100);
            const shiftScale = instCluster && instCluster.totalShiftLoad > 1 ? (1 / instCluster.totalShiftLoad) : 1;
            const effectiveThroughput = assignedWorker ? Math.round(Math.min(catalogData.machineCapacity, workerThroughput) * shiftScale) : 0;
            const testLabel = catalogData.testLabel || 'CBCs';
            const qcCardClass = hasQcIssue
                ? `action-qc-alert${highlightQc ? ' qc-troubleshoot-highlight' : ''}`
                : (inst.qcEnrolled ? 'action-active' : 'action-inactive');
            const qcCardTitle = hasQcIssue
                ? `QC FAILED (${inst.activeQcIssue.ruleLabel}) · Troubleshoot`
                : (inst.qcEnrolled ? 'Performing' : 'Not Performing');
            document.getElementById('instrument-detail-actions').innerHTML = waived
                ? `
                    <button class="instrument-action-card action-active" disabled><span class="instrument-action-label">CLIA Classification</span><strong>Waived (IFU Checks)</strong></button>
                    <button class="instrument-action-card action-active" onclick="closeInstrumentDetail(); openSendOutsModal()"><span class="instrument-action-label">Daily Throughput</span><strong>${effectiveThroughput} / ${catalogData.machineCapacity} ${testLabel}/day</strong></button>
                    ${assignedWorker ? `<button class="instrument-action-card action-active" onclick="closeInstrumentDetail(); openPersonnelModal()"><span class="instrument-action-label">${isClustered ? `Shared Workcell (${instCluster.members.length} units · ${clusterLoadPct}%)` : 'Assigned Staff'}</span><strong>${assignedWorker.title}</strong></button>` : '<button class="instrument-action-card action-inactive" onclick="closeInstrumentDetail(); openPersonnelModal()"><span class="instrument-action-label">Assigned Personnel</span><strong>Unoccupied (MLA+)</strong></button>'}`
                : `
                    <button class="instrument-action-card ${qcCardClass}" onclick="closeInstrumentDetail(); handleQcButtonClick('${inst.id}')"><span class="instrument-action-label">Quality Control</span><strong>${qcCardTitle}</strong></button>
                    <button class="instrument-action-card ${inst.ptEnrolled ? 'action-active' : 'action-inactive'}" onclick="closeInstrumentDetail(); handlePtButtonClick('${inst.id}')"><span class="instrument-action-label">Proficiency Testing</span><strong>${inst.ptEnrolled ? 'PT Enrolled' : 'PT Not Enrolled'}</strong></button>
                    ${assignedWorker ? `<button class="instrument-action-card action-active" onclick="closeInstrumentDetail(); openPersonnelModal()"><span class="instrument-action-label">${isClustered ? `Shared Workcell (${instCluster.members.length} units · ${clusterLoadPct}%)` : `Assigned (${effectiveThroughput}/day)`}</span><strong>${assignedWorker.title}</strong></button>` : '<button class="instrument-action-card action-inactive" onclick="closeInstrumentDetail(); openPersonnelModal()"><span class="instrument-action-label">Assigned Personnel</span><strong>Unoccupied (MLT+)</strong></button>'}`;

            const trainingPanel = document.getElementById('instrument-training-panel');
            if (trainingPanel) {
                const staffingSpecHtml = `<div class="workstation-staffing-spec"><strong>Eligible Staff &amp; Throughput:</strong> ${formatCatalogStaffingSummary(catalogData)}</div>`;
                if (!assignedWorker) {
                    trainingPanel.innerHTML = `
                        <div class="instrument-training-header">
                            <div>
                                <span class="instrument-detail-kicker">Workstation Staff Training</span>
                                <h3>No Personnel Assigned</h3>
                            </div>
                            <span class="status-badge badge-offline">Unassigned</span>
                        </div>
                        ${staffingSpecHtml}
                        <p class="devtools-note">Drag a qualified staff member onto this analyzer on the lab floor, then return to this workstation to train them and manage their competency for <strong>${inst.name}</strong>.</p>`;
                } else {
                    const comp = getStaffCompetencyStatus(assignedWorker, inst.catalogId);
                    const trained = assignedWorker.training?.[catalogData.id] || null;
                    const signers = getAuthorizedCompetencySigners();
                    const history = Array.isArray(assignedWorker.competencies?.[catalogData.id]) ? assignedWorker.competencies[catalogData.id] : [];
                    const badgeClass = comp.status === 'current' ? 'badge-pass' : comp.status === 'due-soon' ? 'badge-offline' : 'badge-fail';
                    const trainingActionHtml = !trained
                        ? `
                            <div class="workstation-train-controls">
                                <label class="workstation-signer-label">
                                    <span>Authorizing Supervisor</span>
                                    <select id="workstation-train-signer" class="competency-select">
                                        ${signers.map(s => `<option value="${s.id}">${s.label}</option>`).join('')}
                                    </select>
                                </label>
                                <button type="button" class="compliance-action workstation-train-btn" onclick="trainAssignedStaffOnWorkstation('${inst.id}')">Train ${getPersonnelShortLabel(assignedWorker)} on ${catalogData.name} (Day ${currentDay})</button>
                            </div>`
                        : !waived
                            ? `
                                <div class="workstation-trained-meta">
                                    <span>Initial training saved Day ${trained.trainedDay} · Signed by ${trained.signedBy}</span>
                                    <span>${history.length ? `${history.length} competency assessment${history.length === 1 ? '' : 's'} on file` : 'No 6-element competency signed yet'}</span>
                                </div>
                                <div class="workstation-train-controls">
                                    <button type="button" class="compliance-action workstation-train-btn" onclick="openCompetencyModal('${assignedWorker.id}', '${catalogData.id}', '${inst.id}')">Complete ${comp.nextLabel} 6-Element Competency</button>
                                </div>`
                            : `
                                <div class="workstation-trained-meta">
                                    <span>✓ Initial training saved Day ${trained.trainedDay} · Signed by ${trained.signedBy}</span>
                                    <span>CLIA-waived instrument: initial IFU training is complete.</span>
                                </div>`;

                    trainingPanel.innerHTML = `
                        <div class="instrument-training-header">
                            <div class="workstation-staff-summary">
                                <span class="workstation-staff-avatar">${getPersonnelAvatarHtml(assignedWorker)}</span>
                                <div>
                                    <span class="instrument-detail-kicker">Workstation Staff Training</span>
                                    <h3>${getPersonnelDisplayName(assignedWorker)} <small style="color:var(--text-muted); font-weight:600;">(${getPersonnelShortLabel(assignedWorker)})</small></h3>
                                </div>
                            </div>
                            <span class="status-badge ${badgeClass}">${comp.label}</span>
                        </div>
                        ${staffingSpecHtml}
                        ${trainingActionHtml}`;
                }
            }
            const lastMaintenance = inst.maintenanceLog.length ? inst.maintenanceLog[inst.maintenanceLog.length - 1] : null;
            document.getElementById('instrument-last-maintenance').textContent = lastMaintenance ? `Day ${lastMaintenance.day} · ${lastMaintenance.label}` : 'Not yet performed';
            document.getElementById('instrument-maintenance-schedule').textContent = waived ? 'Per IFU · Electronic checks' : 'Monthly · every 30 in-game days';
            document.getElementById('instrument-maintenance-note').textContent = waived
                ? `CLIA-waived ${catalogData.name}: follow manufacturer IFU; abnormal or confirmatory specimens (${Math.round((catalogData.abnormalSendOutRate || 0) * 100)}%) are routed as send-outs.${isClustered ? ` Linked in a ${instCluster.members.length}-unit shared workcell (${clusterLoadPct}% shift load).` : ''}`
                : `Preventive maintenance is recorded automatically every 30 in-game days.${isClustered ? ` Linked in a ${instCluster.members.length}-unit shared workcell (${clusterLoadPct}% shift load).` : ''}`;
            document.getElementById('instrument-detail-modal').style.display = 'flex';
        }
        function closeInstrumentDetail() {
            document.getElementById('instrument-detail-modal').style.display = 'none';
            activeInstrumentDetailId = null;
        }
        function discardInstrument() {
            const inst = ownedInstruments.find(item => item.id === activeInstrumentDetailId);
            if (!inst || !window.confirm(`Discard ${inst.name}? This will permanently remove it from the lab.`)) return;
            const discardedName = inst.name;
            personnel.forEach(member => {
                if (member.assignedInstrumentId === inst.id) member.assignedInstrumentId = null;
            });
            ownedInstruments = ownedInstruments.filter(item => item.id !== inst.id);
            renumberOwnedInstruments();
            recordTurnEvent({ category: 'event', severity: 'info', title: `Analyzer Discarded: ${discardedName}`, detail: `${discardedName} was permanently removed from the laboratory floor.` });
            complianceState.ptEnrollment = ownedInstruments.length > 0 && ownedInstruments.every(item => item.ptEnrolled);
            closeInstrumentDetail();
            renderOwnedInstrumentSprites();
            if (rosterModal.style.display === 'flex') populateRoster();
            updateUI();
        }
        function toggleInstrumentOnline() {
            const inst = ownedInstruments.find(item => item.id === activeInstrumentDetailId);
            if (!inst) return;
            const catalogData = getCatalogItem(inst.catalogId);
            if (inst.status === 'Online') {
                inst.status = 'Offline';
            } else {
                const assignedWorker = personnel.find(member => member.id === inst.staffAssignmentId);
                if (!assignedWorker) {
                    alert('Assign a qualified staff member to this analyzer before switching it online.');
                    return;
                }
                if (!canRoleOperateCatalog(assignedWorker.roleId, catalogData)) {
                    alert(`${assignedWorker.title} is not qualified to operate ${inst.name}.`);
                    return;
                }
                if (!catalogData?.waived) {
                    const missingSetup = [];
                    if (!inst.qcEnrolled) missingSetup.push('QC is not performing');
                    if (!inst.ptEnrolled) missingSetup.push('PT enrollment is not active');
                    if (!isInstrumentVerified(inst)) missingSetup.push('method verification is incomplete');
                    if (!inst.sopSigned) missingSetup.push('SOP is unsigned');
                    if (!inst.lisMapping?.signed) missingSetup.push('LIS mapping is unverified');
                    if (missingSetup.length && !window.confirm(`${missingSetup.join(', ')}. Bringing a non-waived analyzer online without these safeguards risks inspection deficiencies. Switch it online anyway?`)) return;
                }
                inst.status = 'Online';
            }
            updateInstrumentFloorStatus(inst);
            openInstrumentDetail(inst.id);
            if (rosterModal.style.display === 'flex') populateRoster();
            updateUI();
        }
        function recordScheduledInstrumentMaintenance() {
            ownedInstruments.forEach(inst => {
                if (isWaivedInstrument(inst) || !Number.isFinite(inst.nextMaintenanceDay) || currentDay < inst.nextMaintenanceDay) return;
                inst.maintenanceLog ||= [];
                inst.maintenanceLog.push({ day: currentDay, label: 'Monthly preventive maintenance' });
                inst.lastMaintenanceDay = currentDay;
                inst.nextMaintenanceDay += 30;
                recordTurnEvent({ category: 'event', severity: 'info', title: `Monthly Maintenance Completed: ${inst.name}`, detail: `Scheduled 30-day preventive maintenance was documented for ${inst.name}.` });
            });
        }

        function getPersonnelShortLabel(member) {
            const labels = { mla: 'MLA', mlt: 'MLT', mls: 'MLS', lead_tech: 'Lead Tech', lis_specialist: 'LIS', qa_officer: 'QA' };
            return labels[member.roleId] || member.title;
        }
        function renderInstrumentAssignmentSlot(inst, sprite, hideIndividualSlot = false) {
            if (!sprite) return;
            sprite.querySelector('.instrument-assignment-slot')?.remove();
            sprite.querySelector('.instrument-occupied-status')?.remove();
            if (!hideIndividualSlot) {
                const slot = document.createElement('div');
                slot.className = `instrument-assignment-slot${inst.staffAssignmentId ? ' occupied' : ''}`;
                slot.dataset.instrumentId = inst.id;
                slot.setAttribute('aria-label', inst.staffAssignmentId ? 'Occupied analyzer staff slot' : 'Drop a staff member here to assign');
                const assignedMember = personnel.find(member => member.id === inst.staffAssignmentId);
                if (assignedMember) {
                    const worker = document.createElement('span');
                    worker.className = 'assigned-worker-sprite';
                    worker.dataset.draggablePersonnelId = assignedMember.id;
                    worker.title = `${getPersonnelDisplayName(assignedMember)} (${assignedMember.title}) · Drag to another analyzer or back to the personnel dock`;
                    worker.innerHTML = getPersonnelAvatarHtml(assignedMember);
                    worker.onclick = event => event.stopPropagation();
                    slot.appendChild(worker);
                    const label = document.createElement('span');
                    label.textContent = `${getPersonnelFirstName(assignedMember)} (${getPersonnelShortLabel(assignedMember)})`;
                    slot.appendChild(label);
                } else {
                    slot.append('Drop staff here');
                }
                sprite.appendChild(slot);
            }
            const workstationState = document.createElement('span');
            workstationState.className = `instrument-workstation-status ${inst.status === 'Online' ? 'online' : 'offline'}`;
            workstationState.textContent = inst.status === 'Online' ? 'Online' : 'Offline';
            sprite.appendChild(workstationState);
            sprite.querySelector('.instrument-qc-alert-pip')?.remove();
            if (inst.activeQcIssue && !inst.activeQcIssue.resolved) {
                const pip = document.createElement('span');
                pip.className = 'instrument-qc-alert-pip';
                pip.textContent = '! QC';
                pip.title = `Failed QC (${inst.activeQcIssue.ruleLabel}) — Click analyzer to troubleshoot`;
                sprite.appendChild(pip);
            }
        }
        function updateInstrumentFloorStatus(inst) {
            const badge = document.getElementById(inst.id)?.querySelector('.instrument-workstation-status');
            if (!badge) return;
            const isOnline = inst.status === 'Online';
            badge.textContent = isOnline ? 'Online' : 'Offline';
            badge.classList.toggle('online', isOnline);
            badge.classList.toggle('offline', !isOnline);
        }
        function renderPersonnelFloorDock() {
            const dock = document.getElementById('personnel-floor-dock');
            const workerContainer = document.getElementById('personnel-floor-workers');
            const count = document.getElementById('unassigned-personnel-count');
            if (!dock || !workerContainer || !count) return;
            const unassigned = personnel.filter(member => !member.assignedInstrumentId);
            count.textContent = `${unassigned.length} available`;
            workerContainer.replaceChildren();
            if (!unassigned.length) {
                workerContainer.innerHTML = `<span class="personnel-floor-empty">${personnel.length ? 'All hired staff are assigned to analyzers.' : 'No staff hired.'}</span>`;
                return;
            }
            unassigned.forEach(member => {
                const token = document.createElement('button');
                token.type = 'button';
                token.className = 'floor-personnel-token';
                token.dataset.draggablePersonnelId = member.id;
                token.innerHTML = `${getPersonnelAvatarHtml(member)}<span>${getPersonnelFirstName(member)} · ${getPersonnelShortLabel(member)}</span>`;
                token.title = `${getPersonnelDisplayName(member)} (${member.title}) · Click to view profile, or drag to an analyzer staff slot`;
                token.addEventListener('keydown', e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (!activeInstrument) openStaffProfileModal(member.id);
                    }
                });
                workerContainer.appendChild(token);
            });
        }
        let draggedPersonnelId = null;
        let personnelDragGhost = null;
        let personnelDragToken = null;
        let personnelDragOrigin = null;
        let personnelDragStartX = 0;
        let personnelDragStartY = 0;
        let personnelDragMoved = false;
        const PERSONNEL_DRAG_THRESHOLD = 6;
        function handlePersonnelPointerDown(event) {
            const token = event.target.closest('[data-draggable-personnel-id]');
            if (!token || event.button !== 0 || (!token.closest('#personnel-floor-dock') && !token.closest('.instrument-assignment-slot'))) return;
            draggedPersonnelId = token.dataset.draggablePersonnelId;
            personnelDragToken = token;
            personnelDragOrigin = token.closest('#personnel-floor-dock') ? 'dock' : 'slot';
            personnelDragStartX = event.clientX;
            personnelDragStartY = event.clientY;
            personnelDragMoved = false;
            event.preventDefault();
        }
        function movePersonnelDragGhost(event) {
            if (!draggedPersonnelId) return;
            if (!personnelDragMoved) {
                const dist = Math.hypot(event.clientX - personnelDragStartX, event.clientY - personnelDragStartY);
                if (dist < PERSONNEL_DRAG_THRESHOLD) return;
                personnelDragMoved = true;
                if (personnelDragToken) {
                    personnelDragToken.classList.add('dragging');
                    personnelDragGhost = personnelDragToken.cloneNode(true);
                    personnelDragGhost.classList.add('personnel-drag-ghost');
                    document.body.appendChild(personnelDragGhost);
                }
            }
            if (personnelDragGhost) {
                personnelDragGhost.style.left = `${event.clientX}px`;
                personnelDragGhost.style.top = `${event.clientY}px`;
            }
            document.querySelectorAll('.instrument-assignment-slot').forEach(slot => slot.classList.remove('drop-ready'));
            document.getElementById('personnel-floor-dock')?.classList.remove('drop-ready');
            const dropTarget = document.elementFromPoint(event.clientX, event.clientY);
            dropTarget?.closest('.instrument-assignment-slot')?.classList.add('drop-ready');
            if (dropTarget?.closest('#personnel-floor-dock')) document.getElementById('personnel-floor-dock')?.classList.add('drop-ready');
        }
        function clearPersonnelDragState() {
            document.querySelectorAll('.floor-personnel-token.dragging').forEach(token => token.classList.remove('dragging'));
            personnelDragGhost?.remove();
            personnelDragGhost = null;
            personnelDragToken = null;
            personnelDragOrigin = null;
            personnelDragMoved = false;
            draggedPersonnelId = null;
            document.querySelectorAll('.instrument-assignment-slot.drop-ready').forEach(drop => drop.classList.remove('drop-ready'));
            document.getElementById('personnel-floor-dock')?.classList.remove('drop-ready');
        }
        function handlePersonnelPointerUp(event) {
            if (!draggedPersonnelId) return;
            const memberId = draggedPersonnelId;
            const origin = personnelDragOrigin;
            const didDrag = personnelDragMoved;
            clearPersonnelDragState();
            if (!didDrag) {
                if (origin === 'dock' && !activeInstrument) {
                    openStaffProfileModal(memberId);
                }
                return;
            }
            const dropTarget = document.elementFromPoint(event.clientX, event.clientY);
            const slot = dropTarget?.closest('.instrument-assignment-slot');
            const dockDrop = dropTarget?.closest('#personnel-floor-dock');
            if (slot) assignPersonnelToInstrument(memberId, slot.dataset.instrumentId);
            else if (dockDrop) unassignPersonnel(memberId);
        }
        function assignPersonnelToInstrument(personnelId, instrumentId) {
            const member = personnel.find(item => item.id === personnelId);
            const target = ownedInstruments.find(item => item.id === instrumentId);
            if (!member || !target) return;
            const clusters = getWorkcellClusters();
            const targetCluster = clusters.find(c => c.members.some(m => m.id === instrumentId));
            const targetMembers = targetCluster ? targetCluster.members : [target];
            const eligibleMembers = targetMembers.filter(m => canRoleOperateCatalog(member.roleId, getCatalogItem(m.catalogId)));
            if (!eligibleMembers.length) {
                alert(`${member.title} cannot operate ${target.name}. MLAs may only operate CLIA-waived instruments; assign an MLT or MLS to moderate- or high-complexity analyzers.`);
                return;
            }
            if (targetCluster?.workerId && targetCluster.workerId !== personnelId) return;

            // Remove worker from any previous machines/clusters
            ownedInstruments.forEach(inst => {
                if (inst.staffAssignmentId === personnelId) {
                    inst.staffAssignmentId = null;
                    inst.status = 'Offline';
                }
            });

            eligibleMembers.forEach(m => {
                m.staffAssignmentId = personnelId;
            });
            member.assignedInstrumentId = targetCluster ? targetCluster.hubInstrumentId : target.id;
            if (eligibleMembers.length < targetMembers.length) {
                alert(`${member.title} was assigned to the CLIA-waived instruments in this workcell. Moderate/high-complexity analyzers in the cluster require an MLT or MLS.`);
            }
            renderOwnedInstrumentSprites();
            if (rosterModal.style.display === 'flex') populateRoster();
            updateUI();
        }
        function unassignPersonnel(personnelId) {
            const member = personnel.find(item => item.id === personnelId);
            if (!member) return;
            ownedInstruments.forEach(inst => {
                if (inst.staffAssignmentId === personnelId) {
                    inst.staffAssignmentId = null;
                    inst.status = 'Offline';
                }
            });
            member.assignedInstrumentId = null;
            renderOwnedInstrumentSprites();
            if (rosterModal.style.display === 'flex') populateRoster();
            updateUI();
        }

        function hasQualifiedHighComplexityStaff() {
            return personnel.some(m => m.roleId === 'mls' || m.roleId === 'lead_tech');
        }

        function calculateDailyFinancials() {
            const revenueBonus = complianceState.agency === 'CAP' ? 1.1 : 1;
            const cbcRate = Math.round(gameConfig.revenuePerTest * revenueBonus * 100) / 100;
            const testingAllowed = Boolean(complianceState.certificate) && !complianceState.testingDisabled;
            const manualDiffActive = complianceState.complexity === 'high' && complianceState.manualDiffEnabled && hasQualifiedHighComplexityStaff();

            // Calculate per-worker shared shift utilization across all online instruments they cover
            const workerShiftLoad = new Map();
            ownedInstruments.forEach(inst => {
                const catalog = getCatalogItem(inst.catalogId);
                if (!catalog || !testingAllowed || inst.status !== 'Online') return;
                const worker = personnel.find(m => m.id === inst.staffAssignmentId);
                if (!worker || !canRoleOperateCatalog(worker.roleId, catalog)) return;
                workerShiftLoad.set(worker.id, (workerShiftLoad.get(worker.id) || 0) + (catalog.shiftLoad ?? 0.5));
            });

            let totalVolume = 0;
            let grossRevenue = 0;
            let reagentCost = 0;
            let sendOutCount = 0;
            let sendOutCost = 0;
            let serviceCost = 0;
            let hasActiveWaivedRun = false;
            let hasActiveNonWaivedRun = false;
            let hasActiveHighRun = false;
            const remainingDemandByCatalog = new Map();
            const analyzerBreakdown = [];

            ownedInstruments.forEach(inst => {
                const catalog = getCatalogItem(inst.catalogId);
                if (!catalog) return;
                const worker = personnel.find(m => m.id === inst.staffAssignmentId);
                const isRental = inst.acquisitionType === 'reagent_rental';
                const instService = isRental ? (catalog.reagentRentalDailyFee || 0) : (catalog.dailyServiceContract || 0);
                serviceCost += instService;

                const canRun = testingAllowed && inst.status === 'Online' && worker && canRoleOperateCatalog(worker.roleId, catalog);
                const staffCap = worker ? (catalog.staffThroughput?.[worker.roleId] || 0) : 0;
                const totalWorkerLoad = worker ? (workerShiftLoad.get(worker.id) || 0) : 0;
                const shiftScale = totalWorkerLoad > 1 ? (1 / totalWorkerLoad) : 1;
                const rawVolume = canRun ? Math.min(catalog.machineCapacity, staffCap) : 0;
                let volume = canRun ? Math.max(1, Math.round(rawVolume * shiftScale)) : 0;
                let demandCapped = false;
                const dailyDemandCap = Number.isFinite(catalog.dailyDemandCap) ? catalog.dailyDemandCap : null;
                if (canRun && dailyDemandCap !== null) {
                    if (!remainingDemandByCatalog.has(catalog.id)) {
                        remainingDemandByCatalog.set(catalog.id, dailyDemandCap);
                    }
                    const remaining = remainingDemandByCatalog.get(catalog.id);
                    if (volume > remaining) {
                        volume = Math.max(0, remaining);
                        demandCapped = true;
                    }
                    remainingDemandByCatalog.set(catalog.id, Math.max(0, remaining - volume));
                }
                if (volume > 0) {
                    if (catalog.waived) hasActiveWaivedRun = true;
                    else {
                        hasActiveNonWaivedRun = true;
                        if (catalog.requiredComplexity === 'high') hasActiveHighRun = true;
                    }
                }
                const testLabel = catalog.testLabel || 'CBC';
                const unitPrice = Math.round((catalog.revenuePerTest ?? gameConfig.revenuePerTest) * revenueBonus * 100) / 100;
                const unitReagent = isRental ? (catalog.reagentRentalCostPerTest || catalog.reagentCostPerTest) : catalog.reagentCostPerTest;
                const instReagent = volume * unitReagent;
                const sendRate = (!catalog.waived && manualDiffActive) ? catalog.manualDiffSendOutRate : catalog.abnormalSendOutRate;
                const instSendOuts = Math.round(volume * sendRate);
                const instSendOutCost = instSendOuts * gameConfig.sendOutCostPerSpecimen;
                const instRevenue = volume * unitPrice;

                totalVolume += volume;
                grossRevenue += instRevenue;
                reagentCost += instReagent;
                sendOutCount += instSendOuts;
                sendOutCost += instSendOutCost;

                analyzerBreakdown.push({
                    id: inst.id,
                    catalogId: inst.catalogId,
                    complexityClass: getInstrumentComplexityMeta(catalog).className,
                    complexityDotClass: getInstrumentComplexityMeta(catalog).dotClass,
                    complexityLabel: getInstrumentComplexityMeta(catalog).label,
                    name: inst.name,
                    testLabel,
                    unitPrice,
                    tierLabel: catalog.tierLabel,
                    status: inst.status,
                    waived: Boolean(catalog.waived),
                    isRental,
                    workerTitle: worker ? getPersonnelShortLabel(worker) : 'Unassigned',
                    machineCapacity: catalog.machineCapacity,
                    dailyDemandCap,
                    demandCapped,
                    staffCapacity: staffCap,
                    shiftLoadPct: Math.round((catalog.shiftLoad ?? 0.5) * 100),
                    workerShiftPct: Math.round(totalWorkerLoad * 100),
                    shiftScale,
                    volume,
                    revenue: instRevenue,
                    unitReagent,
                    reagentCost: instReagent,
                    sendOutRate: sendRate,
                    sendOutCount: instSendOuts,
                    sendOutCost: instSendOutCost,
                    serviceCost: instService
                });
            });

            let overheadKey = 'none';
            if (hasActiveHighRun || (hasActiveNonWaivedRun && manualDiffActive)) {
                overheadKey = 'high';
            } else if (hasActiveNonWaivedRun) {
                overheadKey = 'moderate';
            } else if (hasActiveWaivedRun) {
                overheadKey = 'waived';
            }
            const facilityOverhead = gameConfig.facilityOverhead[overheadKey] ?? 0;
            const payroll = getDailyPersonnelPayroll();
            const totalExpenses = Math.round((reagentCost + sendOutCost + serviceCost + facilityOverhead + payroll) * 100) / 100;
            const dailyNet = Math.round((grossRevenue - totalExpenses) * 100) / 100;

            return {
                cbcRate,
                revenueBonus,
                testingAllowed,
                manualDiffActive,
                hasActiveWaivedRun,
                hasActiveNonWaivedRun,
                hasActiveHighRun,
                overheadTier: overheadKey,
                totalVolume,
                grossRevenue: Math.round(grossRevenue * 100) / 100,
                reagentCost: Math.round(reagentCost * 100) / 100,
                sendOutCount,
                sendOutCost: Math.round(sendOutCost * 100) / 100,
                serviceCost: Math.round(serviceCost * 100) / 100,
                facilityOverhead,
                payroll,
                totalExpenses,
                dailyNet,
                analyzerBreakdown
            };
        }

        function advanceShift() {
            currentDay++;
            const fin = calculateDailyFinancials();
            if (fin.hasActiveWaivedRun) activeWaivedTestingDays++;
            if (fin.hasActiveNonWaivedRun) activeNonWaivedTestingDays++;
            currentBudget = Math.round((currentBudget + fin.dailyNet) * 100) / 100;
            cumulativeSendOutCount += fin.sendOutCount;
            cumulativeSendOutCost = Math.round((cumulativeSendOutCost + fin.sendOutCost) * 100) / 100;
            recordScheduledInstrumentMaintenance();
            if (complianceState.capInspectionWindowDaysRemaining !== null) {
                complianceState.capInspectionWindowDaysRemaining = Math.max(0, (complianceState.capInspectionScheduledDay ?? currentDay) - currentDay);
                if (currentDay >= complianceState.capInspectionScheduledDay || complianceState.capInspectionWindowDaysRemaining <= 0) runCapInspection();
            } else if (complianceState.certificationPath === 'cap' && complianceState.certificate?.grade === 'gold' && complianceState.capInspectionStatus === 'complete') {
                if (currentDay >= complianceState.capReinspectionWindowStartDay) {
                    beginCapReinspectionWindow();
                    maybeSendCapReaccreditationNotice();
                    if (currentDay >= complianceState.capReinspectionScheduledDay) runCapInspection();
                }
            } else if (complianceState.capInspectionStatus === 'reinspection-window') {
                complianceState.capReinspectionWindowDaysRemaining = Math.max(0, complianceState.capNextReinspectionDueDay - currentDay);
                maybeSendCapReaccreditationNotice();
                if (currentDay >= complianceState.capReinspectionScheduledDay || currentDay >= complianceState.capNextReinspectionDueDay) runCapInspection();
            } else if (complianceState.certificationPath === 'cms' && complianceState.cmsInspectionStatus === 'window-open') {
                complianceState.cmsSurveyWindowDaysRemaining = Math.max(0, (complianceState.cmsInspectionScheduledDay ?? currentDay) - currentDay);
                maybeSendCmsAdvanceNotice('initial', complianceState.cmsInspectionScheduledDay);
                if (currentDay >= complianceState.cmsInspectionScheduledDay) runCmsInspection();
            } else if (complianceState.certificationPath === 'cms' && complianceState.certificate?.grade === 'gold' && complianceState.cmsInspectionStatus === 'complete') {
                if (currentDay >= complianceState.cmsReinspectionWindowStartDay) {
                    beginCmsReinspectionWindow();
                    maybeSendCmsAdvanceNotice('recertification', complianceState.cmsReinspectionScheduledDay);
                    if (currentDay >= complianceState.cmsReinspectionScheduledDay) runCmsInspection();
                }
            } else if (complianceState.certificationPath === 'cms' && complianceState.cmsInspectionStatus === 'reinspection-window') {
                complianceState.cmsReinspectionWindowDaysRemaining = Math.max(0, (complianceState.cmsNextReinspectionDueDay ?? currentDay) - currentDay);
                maybeSendCmsAdvanceNotice('recertification', complianceState.cmsReinspectionScheduledDay);
                if (currentDay >= complianceState.cmsReinspectionScheduledDay || currentDay >= complianceState.cmsNextReinspectionDueDay) runCmsInspection();
            } else if (complianceState.certificate && complianceState.pocTimer !== null) {
                complianceState.pocTimer--;
                if (complianceState.pocTimer <= 0 && complianceState.deficiencies.length) {
                    complianceState.testingDisabled = true;
                    complianceState.pocTimer = 0;
                    recordTurnEvent({
                        category: 'compliance',
                        severity: 'critical',
                        title: complianceState.certificationPath === 'cms'
                            ? 'CLIA Subpart R Sanction — Testing Suspended'
                            : 'Plan of Correction Deadline Missed — Testing Suspended',
                        detail: complianceState.certificationPath === 'cms'
                            ? 'The 10-calendar-day Form CMS-2567 response deadline expired with unresolved deficiencies (42 CFR 493 Subpart R). Patient testing is suspended until all findings are resolved.'
                            : 'The 30-day Plan of Correction deadline expired with unresolved deficiencies. Patient testing is suspended until compliance is restored.'
                    });
                }
            } else if (complianceState.certificate?.grade === 'waiver') {
                // Certificate of Waiver has no routine CMS/CAP inspection countdown.
            } else if (complianceState.certificate?.grade === 'ppm') {
                // Certificate for PPM Procedures (42 CFR §493.47): exempt from routine biennial CMS/CAP surveys;
                // follows 2-year renewal cycle (coupon 180d prior, payment due 30d prior) and semi-annual (180d) accuracy verification (42 CFR §493.1236(c)(1)).
                const expiresDay = complianceState.certificate.expiresDay ?? ((complianceState.certificate.issuedDay ?? 1) + 730);
                const daysUntilExpiry = expiresDay - currentDay;
                if (daysUntilExpiry <= 180 && daysUntilExpiry > 30 && complianceState.ppmRenewalNoticeSentDay !== expiresDay) {
                    complianceState.ppmRenewalNoticeSentDay = expiresDay;
                    recordTurnEvent({
                        category: 'compliance',
                        severity: 'info',
                        title: 'CLIA PPM Renewal Coupon Issued (6 Months Remaining)',
                        detail: `Your 2-year Certificate for PPM Procedures expires on Day ${expiresDay} (${daysUntilExpiry} days left). Under 42 CFR §493.47, submit your $${gameConfig.ppmFee} biennial renewal at least 30 days prior to expiration.`,
                        actionType: 'compliance'
                    });
                } else if (daysUntilExpiry <= 30 && daysUntilExpiry > 0 && complianceState.ppmFinalNoticeSentDay !== expiresDay) {
                    complianceState.ppmFinalNoticeSentDay = expiresDay;
                    recordTurnEvent({
                        category: 'compliance',
                        severity: 'warning',
                        title: 'CLIA PPM Biennial Renewal Due Within 30 Days',
                        detail: `Your Certificate for PPM Procedures expires on Day ${expiresDay} (${daysUntilExpiry} day${daysUntilExpiry === 1 ? '' : 's'} left). Pay the $${gameConfig.ppmFee} renewal fee in Laboratory Compliance to prevent a certificate lapse.`,
                        actionType: 'compliance'
                    });
                } else if (daysUntilExpiry <= 0 && !complianceState.testingDisabled) {
                    complianceState.testingDisabled = true;
                    recordTurnEvent({
                        category: 'compliance',
                        severity: 'critical',
                        title: 'Certificate for PPM Procedures Expired — Testing Suspended',
                        detail: `Your 2-year CLIA PPM certificate expired on Day ${expiresDay} without biennial renewal. Renew ($${gameConfig.ppmFee}) or upgrade in Laboratory Compliance to resume testing.`,
                        actionType: 'compliance'
                    });
                }
                if (Number.isFinite(complianceState.ppmNextVerificationDueDay) && currentDay >= complianceState.ppmNextVerificationDueDay && complianceState.ppmVerificationNoticeDay !== complianceState.ppmNextVerificationDueDay) {
                    complianceState.ppmVerificationNoticeDay = complianceState.ppmNextVerificationDueDay;
                    recordTurnEvent({
                        category: 'compliance',
                        severity: 'warning',
                        title: 'Semi-Annual PPM Accuracy Verification Due',
                        detail: 'Under 42 CFR §493.1236(c)(1), PPM laboratories must verify the accuracy of PPM procedures at least twice per year (every 180 days). Open Laboratory Compliance to document this check.',
                        actionType: 'compliance'
                    });
                }
            } else if (complianceState.certificationPath === 'cap' && complianceState.certificate?.grade === 'registration') {
                // CAP registration uses its 11-month application deadline and scheduled CAP inspection, not the legacy timer.
            } else if (complianceState.certificationPath === 'cms' && complianceState.certificate?.grade === 'registration') {
                // CMS registration waits for the State Agency Survey Profile (Form CMS-116 Supplement), or runs automatically by Day 365 under 42 CFR §493.1777.
                const issuedDay = complianceState.certificate.issuedDay ?? 1;
                if (complianceState.cmsApplicationSubmittedDay === null && currentDay >= issuedDay + 365) {
                    complianceState.cmsInspectionStatus = 'window-open';
                    complianceState.cmsInspectionCycle = 'initial';
                    complianceState.cmsInspectionScheduledDay = currentDay;
                    runCmsInspection();
                }
            } else if (complianceState.certificate && complianceState.certificate.grade !== 'gold') {
                complianceState.inspectionTimer--;
                if (complianceState.inspectionTimer <= 0) runInspection();
            }
            updateQCDataOnDayAdvance();
            collectCompetencyNotifications();
            checkPeriodicStatChatMessages();
            updateUI();
            if (activeInstrumentDetailId && document.getElementById('instrument-detail-modal').style.display === 'flex') openInstrumentDetail(activeInstrumentDetailId);
            if (document.getElementById('clinical-services-modal')?.style.display === 'flex') renderClinicalServicesModal();
            if (document.getElementById('sendouts-modal')?.style.display === 'flex') renderSendOutsModal();
            if (document.getElementById('budget-modal')?.style.display === 'flex') renderBudgetModal();
            if (!isMultiDayAdvancing && complianceState.capInspectionStatus !== 'results-ready' && complianceState.cmsInspectionStatus !== 'results-ready' && pendingTurnEvents.length > 0) {
                showDailyNotificationSummary();
            }
        }
        function advanceMultipleDays() {
            advanceDaysInput.value = '7';
            advanceDaysModal.style.display = 'flex';
            setTimeout(() => { advanceDaysInput.focus(); advanceDaysInput.select(); }, 0);
        }
        function closeAdvanceDaysModal() {
            advanceDaysModal.style.display = 'none';
        }
        function confirmAdvanceMultipleDays() {
            const requestedDays = Number.parseInt(advanceDaysInput.value, 10);
            if (!Number.isInteger(requestedDays) || requestedDays < 1) return;
            const daysToAdvance = Math.min(requestedDays, 3650);
            closeAdvanceDaysModal();
            const startDay = currentDay + 1;
            isMultiDayAdvancing = true;
            for (let day = 0; day < daysToAdvance; day++) {
                advanceShift();
                const hasCriticalStop = complianceState.capInspectionStatus === 'results-ready' ||
                    complianceState.cmsInspectionStatus === 'results-ready' ||
                    pendingTurnEvents.some(e => e.category === 'qc' && e.severity === 'critical');
                if (hasCriticalStop) break;
            }
            isMultiDayAdvancing = false;
            if (complianceState.capInspectionStatus !== 'results-ready' && complianceState.cmsInspectionStatus !== 'results-ready' && pendingTurnEvents.length > 0) {
                showDailyNotificationSummary(startDay);
            }
        }
        function updateUI() {
            dayDisplay.textContent = currentDay;
            budgetDisplay.textContent = (currentBudget < 0 ? '-$' : '$') + Math.abs(Math.round(currentBudget)).toLocaleString();
            const fin = calculateDailyFinancials();
            const dailyNet = fin.dailyNet;
            const dailyNetLabel = Math.abs(dailyNet).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            if (dailyNet >= 0) { netDisplay.textContent = `+$${dailyNetLabel} / day · ${fin.totalVolume} tests`; netDisplay.className = "net-indicator net-positive"; budgetDisplay.style.color = "var(--positive-color)"; }
            else { netDisplay.textContent = `-$${dailyNetLabel} / day · ${fin.totalVolume} tests`; netDisplay.className = "net-indicator net-negative"; budgetDisplay.style.color = "var(--negative-color)"; }
            if (shopModal.style.display === "flex") { renderShopSegment(); }
            if (complianceModal.style.display === 'flex') renderComplianceModal();
            updateCertificateFrame();
            updatePersonnelAlertBadge();
            updateStatChatBadge();
            renderStatChatFloorNotification();
            scheduleGameSave();
        }

        /* --- LABORATORY BUDGET & PROFITABILITY MATH MODAL --- */
        function openBudgetModal() {
            if (activeInstrument) return;
            renderBudgetModal();
            document.getElementById('budget-modal').style.display = 'flex';
        }
        function closeBudgetModal() {
            document.getElementById('budget-modal').style.display = 'none';
        }
        function formatSignedCurrency(amount) {
            const abs = Math.abs(Number(amount) || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            return amount >= 0 ? `+$${abs}` : `-$${abs}`;
        }
        function renderBudgetModal() {
            const container = document.getElementById('budget-modal-content');
            if (!container) return;
            const fin = calculateDailyFinancials();
            const profitMarginPct = fin.grossRevenue > 0 ? ((fin.dailyNet / fin.grossRevenue) * 100).toFixed(1) : '0.0';
            const monthlyProj = Math.round(fin.dailyNet * 30 * 100) / 100;
            const annualProj = Math.round(fin.dailyNet * 365 * 100) / 100;
            const cashFormatted = (currentBudget < 0 ? '-$' : '$') + Math.abs(currentBudget).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

            // Group payroll by role for clean itemized math
            const payrollByRole = new Map();
            personnel.forEach(member => {
                const key = member.roleId;
                const existing = payrollByRole.get(key) || {
                    title: member.title,
                    count: 0,
                    annualSalary: Number(member.annualSalary) || Math.round((Number(member.salary) || 0) * 365),
                    dailyPerPerson: Math.round((Number(member.salary) || 0) * 100) / 100
                };
                existing.count++;
                payrollByRole.set(key, existing);
            });

            const incomeRowsHtml = fin.analyzerBreakdown.length
                ? fin.analyzerBreakdown.map(row => {
                    const scaleNote = row.shiftScale < 1 ? ` · shared shift ${Math.round(row.shiftScale * 100)}%` : '';
                    const capNote = row.demandCapped && row.dailyDemandCap ? ` · clinic demand cap ${row.dailyDemandCap}/day` : '';
                    const formula = row.volume > 0
                        ? `min(Machine ${row.machineCapacity}, ${row.workerTitle} ${row.staffCapacity})${scaleNote}${capNote} = <strong>${row.volume} ${row.testLabel}</strong> × $${row.unitPrice.toFixed(2)}`
                        : (row.demandCapped && row.dailyDemandCap
                            ? `0 ${row.testLabel}/day — lab-wide clinic demand cap (${row.dailyDemandCap}/day) already met by another bench`
                            : row.status !== 'Online'
                                ? `Offline (0 ${row.testLabel}/day)`
                                : !fin.testingAllowed
                                    ? 'Paused — CLIA certificate required / testing disabled'
                                    : `No qualified staff assigned (0 ${row.testLabel}/day)`);
                    return `<div class="budget-math-row"><div><strong class="instrument-name-with-tier"><span class="complexity-dot ${row.complexityDotClass}" title="${row.complexityLabel}"></span>${row.name}</strong><span class="budget-formula">${formula}</span></div><strong class="${row.revenue > 0 ? 'net-positive' : 'budget-zero'}">+$${row.revenue.toFixed(2)}</strong></div>`;
                }).join('')
                : '<div class="budget-math-row"><div><strong>No Analyzers Installed</strong><span class="budget-formula">Purchase an analyzer and assign qualified staff to generate test revenue.</span></div><strong class="budget-zero">+$0.00</strong></div>';

            const reagentRowsHtml = fin.analyzerBreakdown.filter(r => r.volume > 0).length
                ? fin.analyzerBreakdown.filter(r => r.volume > 0).map(row => `
                    <div class="budget-math-subrow">
                        <span>${row.name}${row.isRental ? ' (Reagent Rental rate)' : ''}: ${row.volume} ${row.testLabel} × $${row.unitReagent.toFixed(2)}</span>
                        <span>-$${row.reagentCost.toFixed(2)}</span>
                    </div>`).join('')
                : '<div class="budget-math-subrow"><span>0 active tests × reagent/supply rate</span><span>-$0.00</span></div>';

            const sendOutRowsHtml = fin.analyzerBreakdown.filter(r => r.volume > 0).length
                ? fin.analyzerBreakdown.filter(r => r.volume > 0).map(row => `
                    <div class="budget-math-subrow">
                        <span>${row.name}: round(${row.volume} × ${Math.round(row.sendOutRate * 100)}%) = ${row.sendOutCount} send-outs × $${gameConfig.sendOutCostPerSpecimen.toFixed(2)}</span>
                        <span>-$${row.sendOutCost.toFixed(2)}</span>
                    </div>`).join('')
                : '<div class="budget-math-subrow"><span>0 active specimens sent out</span><span>-$0.00</span></div>';

            const serviceRowsHtml = fin.analyzerBreakdown.filter(r => r.serviceCost > 0).length
                ? fin.analyzerBreakdown.filter(r => r.serviceCost > 0).map(row => `
                    <div class="budget-math-subrow">
                        <span>${row.name}: ${row.isRental ? 'Reagent Rental daily commitment' : 'Service contract'}</span>
                        <span>-$${row.serviceCost.toFixed(2)}</span>
                    </div>`).join('')
                : '<div class="budget-math-subrow"><span>No active service contracts or rental fees</span><span>-$0.00</span></div>';

            const payrollRowsHtml = payrollByRole.size
                ? Array.from(payrollByRole.values()).map(item => `
                    <div class="budget-math-subrow">
                        <span>${item.count} × ${item.title} ($${item.annualSalary.toLocaleString()}/yr ÷ 365 = $${item.dailyPerPerson.toFixed(2)}/day)</span>
                        <span>-$${(item.count * item.dailyPerPerson).toFixed(2)}</span>
                    </div>`).join('')
                : '<div class="budget-math-subrow"><span>No hired staff (Medical Director salary: $0/day)</span><span>-$0.00</span></div>';

            const activeOverheadLabel = (fin.overheadTier || 'none').toUpperCase();
            const certComplexity = complianceState.complexity || 'none';
            let overheadFormulaText = `Active Testing Tier: ${activeOverheadLabel} (Waived $0 · Moderate $150 · High $300)`;
            if (certComplexity === 'moderate' && fin.overheadTier !== 'moderate') {
                overheadFormulaText = `Active Testing: ${activeOverheadLabel} (CLIA Moderate $150/day starts once a moderate-complexity analyzer is online & running)`;
            } else if (certComplexity === 'high' && fin.overheadTier === 'moderate') {
                overheadFormulaText = `Active Testing: MODERATE (CLIA High $300/day starts once high-complexity testing is running)`;
            } else if (certComplexity === 'high' && fin.overheadTier !== 'high') {
                overheadFormulaText = `Active Testing: ${activeOverheadLabel} (CLIA Moderate/High overhead starts once those analyzers are online & running)`;
            }

            container.innerHTML = `
                <div class="scoreboard-summary">
                    <div class="scoreboard-kpi"><span>Current Cash</span><strong style="color:${currentBudget >= 0 ? 'var(--positive-color)' : 'var(--negative-color)'}">${cashFormatted}</strong></div>
                    <div class="scoreboard-kpi"><span>Daily Income</span><strong style="color:var(--positive-color)">+$${fin.grossRevenue.toFixed(2)}</strong></div>
                    <div class="scoreboard-kpi"><span>Daily Expenses</span><strong style="color:var(--negative-color)">-$${fin.totalExpenses.toFixed(2)}</strong></div>
                    <div class="scoreboard-kpi"><span>Daily Profit / Loss</span><strong style="color:${fin.dailyNet >= 0 ? 'var(--positive-color)' : 'var(--negative-color)'}">${formatSignedCurrency(fin.dailyNet)}</strong></div>
                </div>

                <div class="compliance-section">
                    <div class="compliance-status" style="margin-bottom:10px;">
                        <h3 style="margin:0;">1. Daily Income</h3>
                        <span class="budget-rate-pill">$${fin.cbcRate.toFixed(2)} / CBC${fin.revenueBonus > 1 ? ' (includes +10% CAP bonus)' : ''}</span>
                    </div>
                    <div class="budget-math-list">
                        ${incomeRowsHtml}
                    </div>
                    <div class="budget-subtotal-row">
                        <span>Total Daily Gross Income (${fin.totalVolume} total tests/day)</span>
                        <strong class="net-positive">+$${fin.grossRevenue.toFixed(2)} / day</strong>
                    </div>
                </div>

                <div class="compliance-section">
                    <h3>2. Daily Expenses</h3>
                    <div class="budget-math-list">
                        <div class="budget-expense-block">
                            <div class="budget-math-row"><div><strong>Reagents</strong></div><strong class="net-negative">-$${fin.reagentCost.toFixed(2)}</strong></div>
                            ${reagentRowsHtml}
                        </div>
                        <div class="budget-expense-block">
                            <div class="budget-math-row"><div><strong>Reference Lab Send-Outs</strong></div><strong class="net-negative">-$${fin.sendOutCost.toFixed(2)}</strong></div>
                            ${sendOutRowsHtml}
                        </div>
                        <div class="budget-expense-block">
                            <div class="budget-math-row"><div><strong>Service Contracts &amp; Reagent Rental Fees</strong></div><strong class="net-negative">-$${fin.serviceCost.toFixed(2)}</strong></div>
                            ${serviceRowsHtml}
                        </div>
                        <div class="budget-expense-block">
                            <div class="budget-math-row"><div><strong>Facility Overhead</strong><span class="budget-formula">${overheadFormulaText}</span></div><strong class="net-negative">-$${fin.facilityOverhead.toFixed(2)}</strong></div>
                        </div>
                        <div class="budget-expense-block">
                            <div class="budget-math-row"><div><strong>Staff Payroll (${personnel.length} hired)</strong></div><strong class="net-negative">-$${fin.payroll.toFixed(2)}</strong></div>
                            ${payrollRowsHtml}
                        </div>
                    </div>
                    <div class="budget-subtotal-row">
                        <span>Total Daily Expenses ($${fin.reagentCost.toFixed(2)} + $${fin.sendOutCost.toFixed(2)} + $${fin.serviceCost.toFixed(2)} + $${fin.facilityOverhead.toFixed(2)} + $${fin.payroll.toFixed(2)})</span>
                        <strong class="net-negative">-$${fin.totalExpenses.toFixed(2)} / day</strong>
                    </div>
                </div>

                <div class="budget-bottom-line ${fin.dailyNet >= 0 ? 'profitable' : 'unprofitable'}">
                    <div class="budget-equation">
                        <span class="budget-equation-label">Daily Bottom Line</span>
                        <code>+$${fin.grossRevenue.toFixed(2)} (Income) − $${fin.totalExpenses.toFixed(2)} (Expenses) = ${formatSignedCurrency(fin.dailyNet)} / day</code>
                    </div>
                    <div class="budget-bottom-metrics">
                        <div><span>Profit Margin</span><strong>${profitMarginPct}%</strong></div>
                        <div><span>30-Day Projection</span><strong>${formatSignedCurrency(monthlyProj)}</strong></div>
                        <div><span>Annual Run-Rate</span><strong>${formatSignedCurrency(annualProj)}</strong></div>
                    </div>
                </div>

                <div class="cap-form-actions">
                    <button class="quiz-back-btn" onclick="closeBudgetModal()">Close</button>
                </div>
            `;
        }

        /* --- STATCHAT (LIS CLINICAL, PERSONNEL & VENDOR MESSAGING) & LAB OPERATIONS --- */
        let activeClinicalServicesTab = 'statchat';
        let activeConsultSession = null;
        let completedClinicalConsults = [];

        function buildStatChatPersona(roleId, existingNames = new Set()) {
            const identity = generateStaffIdentity(roleId, existingNames);
            const parts = identity.name.trim().split(/\s+/);
            const firstName = parts[0] || identity.name;
            const lastName = parts.slice(1).join(' ') || firstName;
            existingNames.add(identity.name);
            return {
                fullName: identity.name,
                firstName,
                lastName,
                displayName: roleId === 'clinician_hematology' ? `Dr. ${identity.name}, MD` : identity.name,
                gender: identity.gender,
                avatar: identity.avatar
            };
        }

        function createDefaultStatChatState() {
            const usedNames = new Set((personnel || []).map(m => m.name).filter(Boolean));
            return {
                threads: {},
                activeThreadId: 'clinician_hematology',
                completedCaseIds: [],
                lastIncomingDay: 0,
                floorNotifThreadId: null,
                personas: {
                    clinician_hematology: buildStatChatPersona('clinician_hematology', usedNames),
                    vendor_diagnostics: buildStatChatPersona('vendor_diagnostics', usedNames)
                }
            };
        }
        let statChatState = createDefaultStatChatState();

        function ensureStatChatPersonas() {
            statChatState.personas ||= {};
            const usedNames = new Set((personnel || []).map(m => m.name).filter(Boolean));
            if (statChatState.personas.clinician_hematology?.fullName) {
                usedNames.add(statChatState.personas.clinician_hematology.fullName);
            }
            if (statChatState.personas.vendor_diagnostics?.fullName) {
                usedNames.add(statChatState.personas.vendor_diagnostics.fullName);
            }
            if (!statChatState.personas.clinician_hematology?.fullName || !statChatState.personas.clinician_hematology?.avatar) {
                statChatState.personas.clinician_hematology = buildStatChatPersona('clinician_hematology', usedNames);
            }
            if (!statChatState.personas.vendor_diagnostics?.fullName || !statChatState.personas.vendor_diagnostics?.avatar) {
                statChatState.personas.vendor_diagnostics = buildStatChatPersona('vendor_diagnostics', usedNames);
            }
            return statChatState.personas;
        }

        function getStatChatPersona(roleId) {
            return ensureStatChatPersonas()[roleId] || null;
        }

        function getStatChatPersonaAvatarHtml(persona, fallbackSvgFn) {
            if (persona?.avatar && window.labCloud && typeof window.labCloud.renderStaffAvatarSvg === 'function') {
                return `<div class="personnel-role-sprite staff-custom-avatar" aria-hidden="true">${window.labCloud.renderStaffAvatarSvg(persona.avatar, 'pixel-avatar-svg', `${persona.displayName || persona.fullName} avatar`)}</div>`;
            }
            return `<div class="personnel-role-sprite" aria-hidden="true">${fallbackSvgFn()}</div>`;
        }

        function formatStatChatTemplateText(text) {
            if (typeof text !== 'string') return '';
            const heme = getStatChatPersona('clinician_hematology');
            const vendor = getStatChatPersona('vendor_diagnostics');
            return text
                .replace(/\{HEME_DOCTOR_LAST\}/g, `Dr. ${heme?.lastName || 'Hematology'}`)
                .replace(/\{HEME_DOCTOR_NAME\}/g, heme?.displayName || 'Hematology Attending, MD')
                .replace(/\{VENDOR_NAME\}/g, vendor?.fullName || 'your instrument vendor representative');
        }

        function getHematologistPortraitSvg() {
            return `<svg viewBox="0 0 64 64" class="pixel-avatar-svg" role="img" aria-label="Hematologist" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="0" width="64" height="64" rx="8" fill="#0f172a"/>
                <rect x="0" y="0" width="64" height="22" fill="#172554" opacity="0.55"/>
                <circle cx="52" cy="14" r="7" fill="#991b1b" opacity="0.4"/>
                <circle cx="52" cy="14" r="3" fill="#fca5a5" opacity="0.35"/>
                <rect x="18" y="10" width="28" height="9" fill="#3f2a1d"/>
                <rect x="15" y="15" width="34" height="15" fill="#3f2a1d"/>
                <rect x="15" y="24" width="6" height="14" fill="#2d1d14"/>
                <rect x="43" y="24" width="6" height="14" fill="#2d1d14"/>
                <rect x="20" y="17" width="24" height="16" fill="#f0c4a0"/>
                <rect x="20" y="15" width="16" height="4" fill="#3f2a1d"/>
                <rect x="34" y="16" width="10" height="3" fill="#523626"/>
                <rect x="22" y="22" width="8" height="5" fill="#0f172a"/>
                <rect x="23" y="23" width="6" height="3" fill="#e0f2fe"/>
                <rect x="25" y="24" width="2" height="2" fill="#0f172a"/>
                <rect x="34" y="22" width="8" height="5" fill="#0f172a"/>
                <rect x="35" y="23" width="6" height="3" fill="#e0f2fe"/>
                <rect x="37" y="24" width="2" height="2" fill="#0f172a"/>
                <rect x="30" y="23" width="4" height="1.5" fill="#475569"/>
                <rect x="28" y="29" width="8" height="2" fill="#b45353"/>
                <rect x="28" y="33" width="8" height="5" fill="#e4b18a"/>
                <rect x="14" y="38" width="36" height="26" fill="#f8fafc"/>
                <rect x="26" y="38" width="12" height="26" fill="#9f1239"/>
                <path d="M22 38l10 14 10-14" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                <path d="M23 39v9c0 5 4 8 9 8s9-3 9-8v-9" fill="none" stroke="#334155" stroke-width="2.4"/>
                <circle cx="41" cy="52" r="3.2" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1"/>
                <rect x="17" y="47" width="6" height="8" rx="1" fill="#e2e8f0"/>
                <rect x="18" y="48" width="4" height="2" fill="#be123c"/>
                <rect x="44" y="47" width="4" height="7" fill="#e2e8f0"/>
            </svg>`;
        }

        function getVendorPortraitSvg() {
            return `<svg viewBox="0 0 64 64" class="pixel-avatar-svg" role="img" aria-label="Instrument Vendor Representative" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="0" width="64" height="64" rx="8" fill="#0f172a"/>
                <rect x="0" y="0" width="64" height="20" fill="#1e3a5f" opacity="0.5"/>
                <rect x="20" y="10" width="24" height="8" fill="#1f2937"/>
                <rect x="18" y="15" width="28" height="6" fill="#1f2937"/>
                <rect x="20" y="18" width="24" height="15" fill="#e0ac82"/>
                <rect x="25" y="24" width="3" height="3" fill="#0f172a"/>
                <rect x="36" y="24" width="3" height="3" fill="#0f172a"/>
                <rect x="28" y="29" width="8" height="2" fill="#8b4d3b"/>
                <rect x="28" y="33" width="8" height="5" fill="#cf966b"/>
                <rect x="14" y="38" width="36" height="26" fill="#1e293b"/>
                <rect x="26" y="38" width="12" height="26" fill="#e2e8f0"/>
                <rect x="30" y="40" width="4" height="20" fill="#0ea5e9"/>
                <rect x="41" y="46" width="8" height="9" rx="1" fill="#38bdf8"/>
                <rect x="43" y="48" width="4" height="2" fill="#0f172a"/>
            </svg>`;
        }

        const HEMATOLOGY_UPGRADE_REQUEST_CASE = {
            id: 'heme_upgrade_request',
            title: 'Request for Moderate/High-Complexity Hematology Analyzer',
            isEligible: ctx => ctx.runningPocHeme && !ctx.hasNonWaived,
            steps: [
                {
                    text: 'Hi Director — {HEME_DOCTOR_NAME} from the Hematology Service! Our clinic volume is growing and we’re hitting turnaround delays whenever abnormal CBCs from your waived benchtop POC hematology analyzer have to be sent out. Could your laboratory upgrade to a Moderate- or High-Complexity Hematology Analyzer so we can get faster in-house 5-part differentials and higher daily CBC capacity?',
                    choices: [
                        { text: 'Yes — I’ll amend our CLIA Form CMS-116 to Moderate or High Complexity, acquire a Mid-Range or Top-Tier Hematology Analyzer, hire qualified MLT/MLS staff, and complete method verification, QC, PT, SOP, and LIS mapping before go-live.', best: true, reply: 'That’s exactly the roadmap our clinical service was hoping for! Once you have the Moderate- or High-Complexity Hematology Analyzer installed and settled in, our team will be ready to start routing complex hematology consults your way.' },
                        { text: 'Sure — I’ll buy a Moderate-Complexity analyzer right away and run it under our existing Certificate of Waiver to save time.', best: false, reply: 'Careful! Under CLIA, non-waived moderate- or high-complexity analyzers cannot be operated under a Certificate of Waiver — you must amend Form CMS-116 to Moderate or High Complexity first.' },
                        { text: 'We can just start reporting full 5-part automated differentials off our CLIA-waived benchtop POC analyzer instead.', best: false, reply: 'A waived benchtop POC analyzer must stay strictly within its FDA-cleared waived IFU and cannot perform non-waived 5-part differentials. Upgrading to a Mid-Range or Top-Tier Hematology Analyzer is the right move!' },
                        { text: 'I’ll install a Mid-Range analyzer and have our MLA run patient CBCs on it immediately without hiring an MLT or MLS.', best: false, reply: 'CLIA testing personnel qualifications require at least an MLT or MLS to perform moderate-complexity testing (and MLS for high-complexity manual differentials) — an MLA can only run waived tests.' }
                    ]
                }
            ],
            takeaway: 'Upgrading to a Moderate- or High-Complexity Hematology Analyzer requires amending Form CMS-116, staffing with qualified MLT/MLS personnel, and completing CLIA method verification, QC, PT, SOP sign-off, and LIS mapping.'
        };

        const HEMATOLOGY_NEW_SERVICE_REQUEST_CASE = {
            id: 'heme_new_service_request',
            title: 'Request to Add In-House Moderate/High-Complexity Hematology',
            isEligible: ctx => !ctx.runningPocHeme && !ctx.hasNonWaived,
            steps: [
                {
                    text: 'Hi Director — {HEME_DOCTOR_NAME} from the Hematology Service! Right now our clinic has to send our CBCs and 5-part differentials to an outside reference lab because your laboratory isn’t running in-house automated hematology yet. Could your laboratory add a Moderate- or High-Complexity Hematology Analyzer to bring CBC testing in-house?',
                    choices: [
                        { text: 'Yes — I’ll ensure our CLIA Form CMS-116 covers Moderate or High Complexity, acquire a Mid-Range or Top-Tier Hematology Analyzer, staff it with qualified MLT/MLS personnel, and complete method verification, QC, PT, SOP, and LIS mapping before go-live.', best: true, reply: 'That’s exactly what our clinical service needs! Once you have your Moderate- or High-Complexity Hematology Analyzer installed and running, our team will be ready to partner with your lab on complex hematology consults.' },
                        { text: 'Sure — I’ll acquire a Moderate-Complexity analyzer and run it under a Certificate of Waiver to skip CLIA verification and PT.', best: false, reply: 'Careful! Non-waived moderate- or high-complexity hematology analyzers can never be operated under a Certificate of Waiver — Form CMS-116 must cover Moderate or High Complexity with full verification and PT.' },
                        { text: 'I’ll install a Mid-Range hematology analyzer and release patient CBCs the same afternoon without verification or QC.', best: false, reply: 'CLIA requires 4-part method verification (Accuracy, Precision, AMR, Reference Intervals), QC, PT enrollment, signed SOPs, and LIS mapping before reporting patient results on a non-waived analyzer!' },
                        { text: 'I’ll install a Mid-Range hematology analyzer and staff it exclusively with an MLA.', best: false, reply: 'CLIA testing personnel qualifications require at least an MLT or MLS to operate moderate-complexity analyzers (and MLS for high-complexity manual differentials).' }
                    ]
                }
            ],
            takeaway: 'Adding a Moderate- or High-Complexity Hematology Analyzer requires appropriate CLIA Form CMS-116 complexity, qualified MLT/MLS staff, and completed method verification, QC, PT, SOP sign-off, and LIS mapping.'
        };

        const HEMATOLOGY_CONSULT_CASES = [
            {
                id: 'heme_plt_clumping',
                title: 'Critical Low Platelets Without Bleeding',
                isEligible: ctx => ctx.runningNonWaivedHeme,
                steps: [
                    {
                        text: 'Hi Director — my outpatient clinic patient just resulted with a critical platelet count of 14 × 10³/µL on your hematology analyzer, yet she has zero bruising or petechiae. Should I send her to the ED for an urgent platelet transfusion?',
                        choices: [
                            { text: 'Hold off on transfusion — let’s inspect the peripheral smear immediately to rule out EDTA-induced platelet clumping (pseudothrombocytopenia).', best: true, reply: 'Exactly what I hoped to hear! Your bench tech pulled the smear and confirmed prominent platelet clumps along the feathered edge — classic EDTA pseudothrombocytopenia.' },
                            { text: 'Yes, 14 × 10³/µL is a critical platelet value — admit her and transfuse platelets immediately.', best: false, reply: 'Hold on — she has zero bleeding symptoms, and platelet transfusions carry real risks (TRALI, reactions, alloimmunization). Shouldn’t we check the peripheral smear for pseudothrombocytopenia first?' },
                            { text: 'Re-run the exact same lavender-top EDTA tube on the analyzer to confirm the count.', best: false, reply: 'Re-running the same EDTA tube usually gives the same falsely low count because EDTA-dependent antibodies keep platelets clumped. Pulling a peripheral smear first is the right move!' },
                            { text: 'Cancel the CBC altogether and tell the patient to repeat it next month.', best: false, reply: 'We can’t ignore a critical platelet flag without verifying whether it’s true thrombocytopenia or an in-vitro artifact — a quick smear review settles this today!' }
                        ]
                    },
                    {
                        text: 'Now that we confirmed EDTA platelet clumping on the smear, what tube should my clinic redraw so your lab can report an accurate platelet count?',
                        choices: [
                            { text: 'Redraw in a light-blue-top sodium citrate tube and multiply the platelet count by 1.1 to correct for anticoagulant dilution.', best: true, reply: 'Perfect — the sodium citrate redraw came back at 238 × 10³/µL (corrected)! You just saved this patient an unnecessary ED visit and transfusion. Thanks for the fast consult!' },
                            { text: 'Redraw in a tiger-top serum separator (SST) tube so there is no EDTA present.', best: false, reply: 'Careful — blood in an SST clots, which consumes all the platelets into the fibrin clot! Try an alternative liquid anticoagulant instead.' },
                            { text: 'Redraw in EDTA again, but chill the specimen on ice during transport.', best: false, reply: 'Chilling actually worsens EDTA-dependent platelet clumping! Switching to sodium citrate (light-blue top with a 1.1× dilution correction) solves it cleanly.' },
                            { text: 'Draw a gray-top sodium fluoride/potassium oxalate tube.', best: false, reply: 'Gray-top tubes are for glucose/lactate preservation, not CBC platelet counts. A light-blue sodium citrate tube (applying the 1.1× correction factor) is the standard fix.' }
                        ]
                    }
                ],
                takeaway: 'Always verify unexpected critical thrombocytopenia on a peripheral smear before transfusing; redraw EDTA pseudothrombocytopenia in sodium citrate (×1.1 dilution correction).'
            },
            {
                id: 'heme_cold_agglutinin',
                title: 'Rule of 3 Mismatch & MCHC 49 g/dL',
                isEligible: ctx => ctx.runningNonWaivedHeme,
                steps: [
                    {
                        text: 'Director, I’m reviewing an inpatient CBC: Hemoglobin 11.8 g/dL, Hematocrit 24%, MCV 118 fL, and MCHC 49 g/dL. Those numbers seem physiologically impossible — what’s happening?',
                        choices: [
                            { text: 'That violates the Rule of 3 (Hgb × 3 ≈ Hct) with an impossibly high MCHC (>38 g/dL) — classic cold agglutinin clumping RBCs in the tube.', best: true, reply: 'Spot on! Cold autoantibodies cause RBC doublets and triplets to be counted as giant single cells — falsely dropping RBC/Hct while spiking MCV and MCHC.' },
                            { text: 'It’s the classic automated pattern for hereditary spherocytosis.', best: false, reply: 'Hereditary spherocytosis nudges MCHC slightly (~36–38 g/dL), but an MCHC of 49 g/dL with an MCV of 118 fL is an analytic artifact from RBC clumping!' },
                            { text: 'It’s an expected early finding in acute gastrointestinal bleeding.', best: false, reply: 'Acute hemorrhage stays normocytic/normochromic with a normal MCHC — an MCHC of 49 g/dL cannot occur physiologically in vivo.' },
                            { text: 'It indicates severe iron deficiency anemia.', best: false, reply: 'Iron deficiency lowers MCV and MCHC (microcytic, hypochromic) — the exact opposite of MCV 118 and MCHC 49!' }
                        ]
                    },
                    {
                        text: 'Agreed! How should your hematology bench handle this specimen before releasing the final verified CBC?',
                        choices: [
                            { text: 'Pre-warm the specimen in a 37 °C water bath for 15–30 minutes and immediately re-run to disperse the RBC agglutinates.', best: true, reply: 'Awesome — after 37 °C warming, the RBCs dispersed cleanly: MCV 89 fL, Hct 35.1%, and MCHC 33.6 g/dL. Appreciate you catching that before it hit the chart!' },
                            { text: 'Dilute the sample 1:10 with cold saline and re-run.', best: false, reply: 'Cold saline will make cold agglutinins clump even tighter! Warm the specimen at 37 °C instead.' },
                            { text: 'Cancel the Hemoglobin and release only the MCHC and MCV.', best: false, reply: 'Hemoglobin is actually the ONE parameter still accurate here because RBCs are lysed before measuring Hgb — warming at 37 °C corrects RBC, Hct, MCV, and MCHC.' },
                            { text: 'Centrifuge the specimen and run the plasma layer on the hematology analyzer.', best: false, reply: 'Plasma has no RBCs to count! Pre-warming the whole-blood tube at 37 °C for 15–30 minutes disperses the cold agglutinates.' }
                        ]
                    }
                ],
                takeaway: 'An MCHC > 38 g/dL with a broken Rule of 3 flags cold agglutination (or lipemia/hemolysis). Pre-warm at 37 °C for 15–30 min and re-run immediately.'
            },
            {
                id: 'heme_manual_diffs',
                title: 'Manual Differentials & Circulating Blasts',
                isEligible: ctx => ctx.runningNonWaivedHeme && !ctx.runningManualDiffs,
                steps: [
                    {
                        text: 'Hi Director — my oncology clinic is seeing delays when abnormal CBCs reflex to a reference lab for manual differential review. What does CLIA require for your lab to bring manual differentials in-house?',
                        choices: [
                            { text: 'Microscopic manual differentials are CLIA High-Complexity testing — we need a High-Complexity CLIA certificate and qualified MLS testing personnel.', best: true, reply: 'That makes total sense! Once you hold a High-Complexity certificate with MLS staffing, cutting send-outs to 1–2% will hugely speed up oncology care.' },
                            { text: 'An MLA can start reading manual diffs tomorrow without upgrading our CLIA certificate.', best: false, reply: 'Manual peripheral smear differentials are strictly High Complexity under CLIA — never waived — and MLAs are limited to waived testing.' },
                            { text: 'Turn off smear review rules and autoverify all abnormal differential flags straight into the EHR.', best: false, reply: 'Definitely unsafe — autoverifying unresolved blast or immature-cell flags risks missing acute leukemia or schistocytes!' },
                            { text: 'Upgrade to Moderate Complexity only, since manual microscopy is Moderate Complexity.', best: false, reply: 'Actually, manual microscopic peripheral blood differentials are classified as High Complexity under CLIA!' }
                        ]
                    },
                    {
                        text: 'Once manual diffs run in-house, what is your lab’s protocol if a technologist spots circulating blasts on a newly diagnosed patient’s peripheral smear?',
                        choices: [
                            { text: 'Prompt pathologist smear review and urgent clinician phone call with documented read-back of patient ID and critical finding.', best: true, reply: 'Exactly the clinical standard we rely on — documented critical-value read-back and rapid pathologist correlation let us launch the leukemia workup immediately. Thank you!' },
                            { text: 'Release it quietly to the EHR inbox for routine review next week.', best: false, reply: 'New circulating blasts (possible acute leukemia / APL) are an urgent finding requiring prompt pathologist confirmation and direct clinician communication with read-back!' },
                            { text: 'Hold the report until the next Proficiency Testing event confirms the bench passes.', best: false, reply: 'PT is an ongoing quality program — urgent patient results must never wait months for a PT cycle!' },
                            { text: 'Have the phlebotomist text the patient directly with the blast percentage.', best: false, reply: 'Critical hematology findings must be confirmed by pathology and communicated directly to the responsible clinician with documented read-back.' }
                        ]
                    }
                ],
                takeaway: 'Microscopic manual differentials are CLIA High Complexity, and newly identified circulating blasts require prompt pathology review plus urgent clinician call with documented read-back.'
            },
            {
                id: 'heme_new_analyzer',
                title: 'New Hematology Analyzer Go-Live',
                isEligible: ctx => ctx.hasUnverifiedNonWaived,
                steps: [
                    {
                        text: 'I heard your lab is preparing to bring a new automated hematology analyzer online! Can we route my inpatient leukemia CBCs to it the same afternoon the vendor installs it?',
                        choices: [
                            { text: 'Not yet — CLIA requires completing 4-part method verification (Accuracy, Precision, AMR, Reference Intervals), SOP sign-off, QC/PT setup, and LIS mapping first.', best: true, reply: 'I appreciate your thoroughness! Completing all four CLIA verification studies plus LIS mapping ensures my patients’ counts, flags, and critical alerts transmit reliably from day one.' },
                            { text: 'Yes — since it’s FDA-cleared, we can test patients immediately after one control passes.', best: false, reply: 'Even for unmodified FDA-cleared non-waived instruments, CLIA (§493.1253) requires verifying Accuracy, Precision, Reportable Range (AMR), and Reference Intervals first.' },
                            { text: 'No — we must perform a full 6-parameter LDT validation including analytical sensitivity and specificity.', best: false, reply: 'Full 6-parameter validation (adding LoD and analytical specificity) applies to modified assays or LDTs — unmodified FDA-cleared instruments require 4-part verification.' },
                            { text: 'Yes — as long as we notify the vendor, CLIA waives pre-launch verification.', best: false, reply: 'CLIA never waives method verification for non-waived moderate- or high-complexity analyzers!' }
                        ]
                    },
                    {
                        text: 'If your method comparison shows a small shift in the adult platelet reference interval on the new platform, how should we roll that out to clinical teams?',
                        choices: [
                            { text: 'Send a pre-go-live clinical memo summarizing method comparison bias and updated reference ranges, and verify the new ranges transmit accurately in the EHR/LIS.', best: true, reply: 'Proactive clinical communication plus verified LIS reference ranges prevents confusion when trending chemotherapy patients longitudinally. Looking forward to go-live!' },
                            { text: 'Switch silently so clinicians aren’t bothered by extra announcements.', best: false, reply: 'Unannounced shifts in methodology or reference ranges can lead clinicians to misinterpret longitudinal oncology trends. Always communicate changes ahead of go-live!' },
                            { text: 'Keep the old analyzer’s reference ranges hardcoded in the EHR permanently.', best: false, reply: 'EHR reference ranges must reflect the verified active instrument — keeping outdated ranges violates CAP/CLIA reporting standards.' },
                            { text: 'Delete reference ranges from the EHR report altogether.', best: false, reply: 'CLIA requires patient reports to display appropriate reference intervals alongside quantitative results!' }
                        ]
                    }
                ],
                takeaway: 'Unmodified FDA-cleared non-waived instruments require 4-part CLIA verification, LIS verification, SOP sign-off, and proactive clinical communication for any reference-range shifts.'
            }
        ];

        const STAFF_STATCHAT_SCENARIOS = {
            mla: [
                {
                    id: 'mla_unlabeled_cbc_tube',
                    title: 'Unlabeled Clinic CBC Tube',
                    isEligible: ctx => ctx.runningAnyHeme,
                    steps: [
                        {
                            text: 'Hi Director — a lavender-top EDTA tube just arrived from the clinic with a paper requisition attached, but the tube itself has NO patient name or second identifier on it. What should I do?',
                            choices: [
                                { text: 'Reject the unlabeled specimen, document the rejection in the LIS, and ask the clinic to collect a properly labeled tube with two patient identifiers.', best: true, reply: 'Got it! I’ve rejected the unlabeled EDTA tube, logged the pre-analytic rejection, and notified the clinic for a properly labeled recollection.' },
                                { text: 'Write the patient’s name from the requisition onto the tube yourself and run the CBC.', best: false, reply: 'Wait — I was trained never to guess or relabel an unlabeled routine specimen myself because of misidentification risk! Shouldn’t we reject it and request a recollection?' },
                                { text: 'Run the CBC now and ask the clinic nurse to verify the name by phone later.', best: false, reply: 'Testing an unlabeled specimen risks reporting results on the wrong patient! Routine unlabeled specimens must be rejected.' },
                                { text: 'Leave it on the counter until tomorrow’s shift decides.', best: false, reply: 'That would delay patient care and degrade the specimen — we should reject it promptly and notify the clinic right away.' }
                            ]
                        }
                    ],
                    takeaway: 'Never test or relabel a routine unlabeled specimen; reject it, document the error, and request a properly labeled recollection with two patient identifiers.'
                },
                {
                    id: 'mla_unlabeled_tube',
                    title: 'Unlabeled Urine Pregnancy Specimen',
                    isEligible: ctx => ctx.runningUrineHcg,
                    steps: [
                        {
                            text: 'Hi Director — a urine specimen cup just arrived from the clinic with a requisition form attached, but the cup itself has NO patient name or second identifier on it. What should I do?',
                            choices: [
                                { text: 'Reject the unlabeled specimen, document the rejection in the LIS, and ask the clinic to collect a properly labeled specimen with two patient identifiers.', best: true, reply: 'Got it! I’ve rejected the unlabeled cup, logged the pre-analytic rejection, and notified the clinic for a properly labeled recollection.' },
                                { text: 'Write the patient’s name from the requisition onto the cup yourself and run the pregnancy test.', best: false, reply: 'Wait — I was trained never to guess or relabel an unlabeled routine specimen myself because of misidentification risk! Shouldn’t we reject it and request a recollection?' },
                                { text: 'Run the test now and ask the clinic nurse to verify the name by phone later.', best: false, reply: 'Testing an unlabeled specimen risks reporting results on the wrong patient! Routine unlabeled specimens should be rejected.' },
                                { text: 'Leave it on the counter until tomorrow’s shift decides.', best: false, reply: 'That would delay patient care and degrade the specimen — we should reject it promptly and notify the clinic right away.' }
                            ]
                        }
                    ],
                    takeaway: 'Never test or relabel a routine unlabeled specimen; reject it, document the error, and request a properly labeled recollection with two patient identifiers.'
                },
                {
                    id: 'mla_invalid_hcg',
                    title: 'Missing Control Line on Urine hCG',
                    isEligible: ctx => ctx.runningUrineHcg,
                    steps: [
                        {
                            text: 'Quick question on the Waived Urine Pregnancy Test Bench: a patient cassette shows a faint pink line in the Test (T) area, but NO Control (C) line appeared after 3 minutes. Can I report it as Positive?',
                            choices: [
                                { text: 'No — without an internal procedural Control (C) line, the test is INVALID. Do not report it; repeat with a fresh cassette and check kit expiration and storage.', best: true, reply: 'Thank you! I voided that invalid cassette, checked the lot expiration, and repeated on a fresh cassette — the Control (C) line developed cleanly.' },
                                { text: 'Yes — any visible Test (T) line means the patient is pregnant regardless of the Control line.', best: false, reply: 'Per the CLIA-waived manufacturer IFU, if the internal Control (C) line fails to appear, the entire cassette is invalid and cannot be reported!' },
                                { text: 'Report it as Negative since the Control line didn’t show up.', best: false, reply: 'An invalid cassette cannot be reported as Negative OR Positive — we have to discard it and repeat with a fresh cassette per IFU.' },
                                { text: 'Wait 45 minutes to see if a Control line slowly appears later.', best: false, reply: 'Reading past the IFU read window causes false evaporation lines! We must repeat on a fresh cassette within the exact IFU timing.' }
                            ]
                        }
                    ],
                    takeaway: 'For CLIA-waived lateral flow cassettes, a missing Control (C) line invalidates the result — follow manufacturer IFU strictly and repeat on a fresh cassette.'
                },
                {
                    id: 'mla_manual_diff_request',
                    title: 'Scope of Practice: Manual Smear Request',
                    isEligible: ctx => ctx.runningPocHeme,
                    steps: [
                        {
                            text: 'Director, a clinic provider just walked into the lab asking me to make a quick blood smear and tell them whether there are blasts on an abnormal POC CBC. Should I look under the microscope for them?',
                            choices: [
                                { text: 'Politely decline — manual peripheral smear review is CLIA High-Complexity testing outside MLA scope. Route the specimen to a qualified MLS or reference lab.', best: true, reply: 'Will do! I politely explained our CLIA scope limits and routed the specimen properly so a qualified MLS / pathologist handles the review.' },
                                { text: 'Sure — take a quick look and give them an informal verbal impression.', best: false, reply: 'Even an informal verbal impression of a peripheral smear is unauthorized High-Complexity testing for an MLA and a major CLIA/CAP violation!' },
                                { text: 'Tell them our waived POC analyzer already rules out acute leukemia.', best: false, reply: 'A waived benchtop POC hematology analyzer cannot rule out blasts or leukemia — abnormal flags must be routed for proper differential review.' },
                                { text: 'Release the abnormal flag without any follow-up.', best: false, reply: 'Abnormal flags on a waived POC analyzer need appropriate referral or qualified follow-up, not silence.' }
                            ]
                        }
                    ],
                    takeaway: 'Under CLIA, MLAs are limited to waived testing and specimen support — never perform or verbally report moderate- or high-complexity interpretations.'
                },
                {
                    id: 'mla_clotted_edta',
                    title: 'Clotted Lavender-Top CBC Tube',
                    isEligible: ctx => ctx.runningAnyHeme,
                    steps: [
                        {
                            text: 'I just checked a lavender-top EDTA tube for a routine CBC and noticed a visible fibrin clot clinging to the rim. Can I fish the clot out with a wooden stick and run the remaining blood?',
                            choices: [
                                { text: 'No — reject the clotted EDTA tube and request a redraw. Clotting traps platelets and cells, producing falsely low counts and risking analyzer probe clogs.', best: true, reply: 'Makes complete sense! I rejected the clotted specimen, documented it, and called for a properly mixed redraw.' },
                                { text: 'Yes — remove the clot carefully and run the liquid blood left in the tube.', best: false, reply: 'Even after removing the visible clot, platelets and RBCs have already been consumed into it, so the CBC counts would be completely inaccurate — plus microclots can plug the probe!' },
                                { text: 'Vortex the tube hard for 2 minutes to dissolve the clot.', best: false, reply: 'Vortexing won’t reverse fibrin clotting and will lyse the red cells! A clotted EDTA tube must be rejected and redrawn.' },
                                { text: 'Run it anyway and add a note saying “slightly clotted.”', best: false, reply: 'A clotted CBC specimen produces unreliable platelet and cell counts and must never be reported for patient care.' }
                            ]
                        }
                    ],
                    takeaway: 'Never run a clotted EDTA tube — clots falsely depress platelets/cell counts and clog analyzer aspiration probes. Reject and request a redraw.'
                },
                {
                    id: 'mla_ua_dipstick_timing',
                    title: 'Open Urinalysis Strip Bottle & Pad Timing',
                    isEligible: ctx => ctx.runningUrinalysis,
                    steps: [
                        {
                            text: 'Hi Director — on our Waived Urinalysis Dipstick Bench, I noticed the reagent strip bottle cap was left off overnight and the strips look slightly discolored. Should I use them anyway so we don’t waste supplies?',
                            choices: [
                                { text: 'No — discard moisture-exposed or discolored strips, open a fresh unexpired bottle, keep the desiccant cap tightly closed, and run external controls per IFU.', best: true, reply: 'Good call! I discarded the moisture-damaged strips, opened a fresh sealed bottle, verified external QC controls, and reminded everyone to recap immediately after pulling a strip.' },
                                { text: 'Yes — dipstick pads still work fine even if exposed to humidity overnight.', best: false, reply: 'Humidity rapidly degrades chemical reagent pads (especially leukocyte esterase, nitrite, and glucose), producing false results — manufacturer IFU requires discarding exposed/discolored strips!' },
                                { text: 'Leave the strip soaking in the urine cup for 5 minutes to reactivate the dried pads.', best: false, reply: 'Over-soaking washes reagent dyes off the pads and causes pad run-over! Dip briefly, blot the edge, and read at the exact IFU timing.' },
                                { text: 'Only report the pads that still look normal and guess the rest.', best: false, reply: 'Never partially report or guess from compromised reagent strips — open a fresh sealed lot and verify controls per IFU.' }
                            ]
                        }
                    ],
                    takeaway: 'Keep CLIA-waived urinalysis dipstick bottles tightly capped with desiccant, discard discolored/moisture-exposed strips, and follow exact IFU read timings.'
                },
                {
                    id: 'mla_rapid_strep_backup',
                    title: 'Negative Pediatric Rapid Group A Strep',
                    isEligible: ctx => ctx.runningRapidStrepFlu,
                    steps: [
                        {
                            text: 'Quick question on our Waived Rapid Strep / Flu Bench: a 7-year-old clinic patient with fever and exudative pharyngitis just tested NEGATIVE on the rapid Group A Strep antigen cartridge (Control line passed). Are we finished?',
                            choices: [
                                { text: 'No — per manufacturer IFU and clinical guidelines, negative rapid Group A Strep tests in children/adolescents should reflex to a backup throat culture (or molecular PCR) send-out.', best: true, reply: 'Got it! I documented the negative rapid antigen result and routed the backup throat swab to our reference lab for Group A Strep culture to protect against missed rheumatic fever.' },
                                { text: 'Yes — a negative rapid antigen test rules out Group A Strep 100% of the time in children.', best: false, reply: 'Rapid Group A Strep antigen tests have lower sensitivity (~70–90%) in children — IFU and guidelines require backup throat culture/PCR on negative pediatric screens!' },
                                { text: 'Wait 30 minutes past the read window to see if a positive line appears later.', best: false, reply: 'Reading past the IFU read window causes false-positive lines! Honor the exact read time and send a backup throat culture per protocol.' },
                                { text: 'Report it as Positive just to be safe.', best: false, reply: 'Never falsify a negative result as positive — report the rapid screen accurately and send the backup culture/PCR per IFU.' }
                            ]
                        }
                    ],
                    takeaway: 'Follow rapid Group A Strep IFU strictly: negative rapid antigen screens in pediatric patients require backup throat culture or molecular testing.'
                },
                {
                    id: 'mla_manual_esr_tilt',
                    title: 'Tilted Tube & Vibration on Manual ESR Rack',
                    isEligible: ctx => ctx.runningManualEsr,
                    steps: [
                        {
                            text: 'Hi Director — I set up our Manual ESR Rack right next to the tabletop centrifuge, and one of the Westergren tubes is leaning slightly at an angle. Will that affect the 60-minute ESR reading?',
                            choices: [
                                { text: 'Yes — even a 3° tube tilt or bench vibration causes falsely elevated ESR results. Move the rack to a level, vibration-free surface and repeat the specimen strictly vertical.', best: true, reply: 'Great catch! I moved the Manual ESR Rack away from the centrifuge onto a level, vibration-free bench and set up a fresh vertical tube so we don’t report a falsely high sed rate.' },
                                { text: 'No — tilting only lowers the ESR slightly, so you can just add 5 mm/hr.', best: false, reply: 'A tilted sedimentation tube lets plasma stream up along the upper wall while RBCs slide down the lower wall, causing a markedly FALSELY ELEVATED ESR!' },
                                { text: 'Leave it running — centrifuge vibration speeds up accurate settling.', best: false, reply: 'Bench vibrations disrupt rouleaux formation and distort sedimentation — manual ESR racks must sit on a level, vibration-free surface away from drafts and sunlight.' },
                                { text: 'Read it at 30 minutes instead of 60 minutes and multiply by 2.', best: false, reply: 'ESR settling is nonlinear across the hour (lag, decantation, and packing phases) — you must read a manual Westergren ESR at the exact 60-minute IFU mark!' }
                            ]
                        }
                    ],
                    takeaway: 'Manual ESR tubes must be strictly vertical on a level, vibration-free bench away from drafts/sunlight and read at exactly 60 minutes; tilting causes falsely elevated ESR.'
                }
            ],
            mlt: [
                {
                    id: 'mlt_auto_esr_stability',
                    title: 'Delayed & Refrigerated EDTA Tube for Automated ESR',
                    isEligible: ctx => ctx.runningAutoEsr,
                    steps: [
                        {
                            text: 'Director, a clinic courier just dropped off an EDTA tube for our Automated ESR Analyzer that sat at room temperature for 9 hours (and another one straight out of the 4 °C refrigerator). Can I load both onto the analyzer now?',
                            choices: [
                                { text: 'Reject the 9-hour room-temp tube (exceeds 4-hour room-temp ESR stability — RBCs spherocyte and falsely lower ESR); warm the refrigerated tube (<24h) to room temperature and mix gently before running.', best: true, reply: 'Spot on! I rejected the 9-hour room-temp tube for redraw and let the refrigerated tube equilibrate to room temperature with gentle inversion before loading it on the Automated ESR Analyzer.' },
                                { text: 'Run both immediately — EDTA keeps ESR stable for 72 hours at any temperature.', best: false, reply: 'After >4 hours at room temperature, RBCs lose biconcave shape (sphering), inhibiting rouleaux and causing falsely DECREASED ESR! Cold specimens also alter viscosity and must be warmed to room temp first.' },
                                { text: 'Run the 9-hour tube and reject the refrigerated tube since ESR samples can never be refrigerated.', best: false, reply: 'Opposite! EDTA ESR samples are generally stable up to 4 hours at room temp or up to 24 hours refrigerated (if returned to room temperature and well mixed prior to testing).' },
                                { text: 'Add saline to the 9-hour tube to restore the RBCs.', best: false, reply: 'Diluting EDTA blood changes hematocrit and plasma fibrinogen concentration, invalidating the ESR! Always reject over-aged room-temp ESR specimens.' }
                            ]
                        }
                    ],
                    takeaway: 'ESR specimens are time- and temperature-sensitive: >4h at room temp causes RBC sphering and falsely low ESR; refrigerated EDTA samples (<24h) must return to room temp and be gently mixed before testing.'
                },
                {
                    id: 'mlt_pt_referral',
                    title: 'Outside Lab Calling About PT Results',
                    isEligible: ctx => ctx.runningNonWaivedHeme && ctx.hasPtEnrolledHeme,
                    steps: [
                        {
                            text: 'Director, a technologist from a sister clinic across town just called asking what Hemoglobin value we got on our external Proficiency Testing sample before the submission deadline. Can I share our result just to compare?',
                            choices: [
                                { text: 'Absolutely NOT — politely refuse and document the call. Sharing or referring PT samples/results between labs before the deadline is a severe CLIA violation risking certificate revocation.', best: true, reply: 'Good thing I checked with you! I firmly declined to discuss any PT values and logged the incident for our QA record.' },
                                { text: 'Yes — it’s a sister clinic in the same town, so comparing PT results is good teamwork.', best: false, reply: 'Careful! Under CLIA (§493.801), ANY inter-laboratory communication or referral of Proficiency Testing samples or results before the deadline can trigger immediate sanctions and CLIA revocation!' },
                                { text: 'Only share whether our value was high or low without giving the exact number.', best: false, reply: 'Even hinting at PT results with another lab before the submission deadline violates CLIA’s strict ban on PT communication!' },
                                { text: 'Send them half our PT vial so they can double-check it on their instrument.', best: false, reply: 'Intentional PT referral is one of the fastest ways to lose a CLIA certificate and get banned from directing a lab for 2 years!' }
                            ]
                        }
                    ],
                    takeaway: 'CLIA strictly prohibits inter-laboratory communication or referral of Proficiency Testing samples/results prior to the submission deadline — violations risk CLIA certificate revocation.'
                },
                {
                    id: 'mlt_reagent_lot',
                    title: 'New Hematology Reagent Lot Verification',
                    isEligible: ctx => ctx.runningNonWaivedHeme,
                    steps: [
                        {
                            text: 'A brand-new lot number of hematology lyse and diluent reagents just arrived on the bench. Should I swap them onto our non-waived hematology analyzer and resume patient testing immediately?',
                            choices: [
                                { text: 'Perform lot-to-lot verification first (parallel testing of QC and/or patient specimens comparing old vs. new lot within acceptance criteria) before releasing patient results.', best: true, reply: 'On it! I ran parallel QC and patient comparisons between the old and new reagent lots — all parameters matched cleanly within tolerance and are documented.' },
                                { text: 'Swap them straight in — FDA-cleared commercial reagent lots are guaranteed identical.', best: false, reply: 'Even FDA-cleared reagent lots can exhibit lot-to-lot shifts! CAP/CLIA require verifying new reagent lots prior to clinical use.' },
                                { text: 'Run a full 20-day precision and reference-interval study from scratch.', best: false, reply: 'A full initial method verification isn’t needed for a new reagent lot of the same method — targeted lot-to-lot parallel verification with QC/patient samples is the standard requirement.' },
                                { text: 'Mix half of the old bottle into the new bottle to average out any shift.', best: false, reply: 'Never pool different reagent lot numbers! That destroys lot traceability and can destabilize the reagent.' }
                            ]
                        }
                    ],
                    takeaway: 'Always verify new reagent lots against the current lot (parallel QC/patient check) and document acceptability before reporting patient results; never pool different lots.'
                },
                {
                    id: 'mlt_critical_readback',
                    title: 'Critical Hemoglobin Read-Back Pushback',
                    isEligible: ctx => ctx.runningAnyHeme,
                    steps: [
                        {
                            text: 'I’m calling a critical Hemoglobin of 5.2 g/dL to the inpatient floor, and the unit clerk says “Just post it in the EHR, the doctor will see it later.” How should I handle this?',
                            choices: [
                                { text: 'Insist on speaking directly with an authorized licensed caregiver (RN/MD/NP/PA), obtain a full read-back of patient ID and value, and document who received it and when.', best: true, reply: 'Done! I escalated to the charge RN, got a verified read-back of both patient identifiers and the 5.2 g/dL Hemoglobin, and logged the timestamp in the LIS.' },
                                { text: 'Post it in the EHR without calling further since the clerk acknowledged it.', best: false, reply: 'Posting passively to the EHR or leaving a critical value with a non-clinical clerk violates hospital accreditation and CAP critical-value read-back safety standards!' },
                                { text: 'Wait until morning rounds to call the physician directly.', best: false, reply: 'A Hemoglobin of 5.2 g/dL is an immediate life-threatening critical value — escalate right away to an authorized licensed provider or charge nurse.' },
                                { text: 'Suppress the result until a repeat tube is drawn tomorrow.', best: false, reply: 'Never delay a verified critical value! Communicate immediately to an authorized licensed caregiver with documented read-back.' }
                            ]
                        }
                    ],
                    takeaway: 'Critical values must be communicated promptly to an authorized licensed caregiver with documented read-back of patient identity, test, and result.'
                },
                {
                    id: 'mlt_qc_level2_fail',
                    title: 'Level 2 QC Failure (>3 SD)',
                    isEligible: ctx => ctx.runningNonWaivedHeme && ctx.hasQcEnrolledHeme,
                    steps: [
                        {
                            text: 'Morning QC just finished on our hematology analyzer: Level 1 (Normal) passed right on the mean, but Level 2 (Abnormal Low) failed at +3.4 SD. Can I release normal patient CBCs while we troubleshoot Level 2?',
                            choices: [
                                { text: 'No — hold ALL patient results on that analyte/channel until the Level 2 QC failure is investigated, resolved, and repeat QC passes within control limits.', best: true, reply: 'Understood — I’ve held all patient reporting, inspected the control vial and probe, resolved the outlier, and confirmed both QC levels are back in control!' },
                                { text: 'Yes — release normal patients since Level 1 passed, and only hold abnormal patients.', best: false, reply: 'An out-of-control QC level indicates potential analytical failure across the run — CLIA (§493.1256) prohibits releasing patient results when required QC fails.' },
                                { text: 'Repeat Level 2 five times until one run lands inside 2 SD, then release.', best: false, reply: '“Testing into compliance” by repeatedly rerunning without troubleshooting is a classic CAP/CLIA citation!' },
                                { text: 'Turn off Level 2 QC for today and run only Level 1.', best: false, reply: 'Non-waived hematology analyzers require at least two levels of external QC each day of testing — you cannot skip a failing level!' }
                            ]
                        }
                    ],
                    takeaway: 'Never release patient results when required QC is out of control, and never repeatedly rerun QC without investigating the root cause.'
                }
            ],
            mls: [
                {
                    id: 'mls_patient_lookback',
                    title: 'Patient-Impact Lookback After QC Shift',
                    isEligible: ctx => ctx.runningNonWaivedHeme && ctx.hasQcEnrolledHeme,
                    steps: [
                        {
                            text: 'Director, we just uncovered a systematic calibration drift on our non-waived hematology analyzer (2₂ₛ / 10ₓ) that likely started partway through yesterday’s evening shift. We fixed the calibration and QC now passes — are we finished?',
                            choices: [
                                { text: 'Not yet — perform a patient-impact lookback on all specimens reported since the last acceptable QC run, retest available specimens, and issue corrected reports if clinically significant.', best: true, reply: 'Great catch! I pulled every patient run since the last acceptable QC, retested archived tubes on the recalibrated channel, and flagged two discordant results for corrected reports.' },
                                { text: 'Yes — once today’s post-calibration QC passes, previous shifts are automatically closed.', best: false, reply: 'Under CLIA/CAP, fixing the instrument is only half the job — you MUST evaluate whether patients reported since the last good QC were affected!' },
                                { text: 'Delete yesterday’s patient results from the EHR silently without notifying clinicians.', best: false, reply: 'Never silently alter or delete released patient results! Any clinically significant error requires a documented corrected report and clinician notification.' },
                                { text: 'Wait until the next CAP inspection to see if the inspector notices.', best: false, reply: 'Patient safety comes first — performing a timely lookback and issuing corrected reports when needed is required by CLIA and CAP.' }
                            ]
                        }
                    ],
                    takeaway: 'Whenever systematic QC failure is discovered, always evaluate patient results reported back to the last acceptable QC run and issue corrected reports if clinically affected.'
                },
                {
                    id: 'mls_ldt_modification',
                    title: 'Provider Requesting Off-Label Assay Modification',
                    isEligible: ctx => ctx.runningNonWaivedHeme,
                    steps: [
                        {
                            text: 'A clinical researcher asked if we can modify our FDA-cleared hematology analyzer to report a non-cleared body fluid type outside the manufacturer’s IFU. Does our usual 4-part verification cover this?',
                            choices: [
                                { text: 'No — modifying an FDA-cleared assay beyond its IFU makes it a High-Complexity Laboratory Developed Test (LDT) requiring full 6-parameter validation (adding Analytical Sensitivity/LoD and Analytical Specificity).', best: true, reply: 'Crystal clear! I let them know an off-label modification triggers full CLIA High-Complexity validation (Accuracy, Precision, AMR, Reference Intervals, Analytical Sensitivity, and Analytical Specificity) before clinical reporting.' },
                                { text: 'Yes — standard 4-part verification covers any body fluid we want to run.', best: false, reply: '4-part verification applies ONLY to unmodified FDA-cleared assays used strictly per IFU! Off-label modifications require full 6-parameter CLIA validation.' },
                                { text: 'No validation is needed as long as the requesting physician signs a waiver.', best: false, reply: 'A physician’s note never bypasses CLIA §493.1253(b)(2) analytical validation requirements!' },
                                { text: 'We can report it under our Certificate of Waiver as a research test.', best: false, reply: 'If results are used for clinical patient care, they fall under CLIA High-Complexity validation rules — never Certificate of Waiver.' }
                            ]
                        }
                    ],
                    takeaway: 'Unmodified FDA-cleared tests require 4-part verification; modifying an assay or using it off-label makes it a High-Complexity LDT requiring full 6-parameter validation (adding LoD & Analytical Specificity).'
                },
                {
                    id: 'mls_apl_auer_rods',
                    title: 'Stat Peripheral Smear: Suspected APL',
                    isEligible: ctx => ctx.runningManualDiffs,
                    steps: [
                        {
                            text: 'STAT message Director! While performing a manual differential on an ED patient with pancytopenia and bruising, I see abnormal hypergranular promyelocytes with multiple Auer rods (faggot cells). What’s our immediate priority?',
                            choices: [
                                { text: 'Immediate pathologist slide confirmation and STAT phone call to Hematology/ED with documented read-back — suspected APL is a life-threatening DIC emergency requiring urgent ATRA.', best: true, reply: 'Pathology confirmed immediately and {HEME_DOCTOR_LAST}’s team was called with full read-back — they’re starting ATRA and DIC labs right now. Amazing teamwork!' },
                                { text: 'Batch the smear for routine pathology sign-out tomorrow morning.', best: false, reply: 'Acute promyelocytic leukemia (APL) carries a high risk of fatal hemorrhagic DIC within hours — it must be confirmed and called STAT!' },
                                { text: 'Send the slide to an outside reference lab for routine 5-day flow cytometry before telling the ED.', best: false, reply: 'Never delay notifying Hematology/ED for suspected APL while awaiting reference flow/FISH — clinicians start ATRA empirically based on urgent smear morphology!' },
                                { text: 'Report “atypical lymphocytes” so we don’t alarm the clinical team prematurely.', best: false, reply: 'Misclassifying hypergranular promyelocytes with Auer rods could cost the patient’s life — escalate STAT for pathologist confirmation and immediate clinical call.' }
                            ]
                        }
                    ],
                    takeaway: 'Suspected APL (hypergranular promyelocytes / faggot cells with Auer rods) is a hematologic emergency requiring immediate pathologist review and STAT clinician call with read-back.'
                },
                {
                    id: 'mls_competency_cadence',
                    title: 'CLIA 6-Element Competency Schedule',
                    isEligible: ctx => ctx.runningNonWaivedHeme,
                    steps: [
                        {
                            text: 'Hi Director — I’m auditing our training binders before inspection. For a newly hired tech performing non-waived hematology testing, how often must all 6 CLIA competency elements be assessed?',
                            choices: [
                                { text: 'At 6 months, again at 12 months during their first year of testing, and annually thereafter — signed by the Director or a formally delegated supervisor.', best: true, reply: 'Perfect — our binder schedule is set to 6 months, 12 months, and annually thereafter across all 6 CLIA elements!' },
                                { text: 'Once at hire and then every 2 years right before CAP reaccreditation.', best: false, reply: 'CLIA requires semi-annual (6-month and 12-month) 6-element competency assessments during the first year, then annually every year thereafter!' },
                                { text: 'Only when a technologist fails a Proficiency Testing challenge.', best: false, reply: '6-element competency assessments are mandatory on a fixed CLIA schedule (6 months, 12 months, and annually) for every non-waived testing employee!' },
                                { text: 'Monthly for every analyzer in the lab.', best: false, reply: 'Monthly review is for QC — competency assessments follow the 6-month, 12-month, and annual CLIA cadence.' }
                            ]
                        }
                    ],
                    takeaway: 'CLIA requires 6-element competency assessments for non-waived testing personnel at 6 months, 12 months, and annually thereafter.'
                }
            ]
        };

        function getLabTestingContext() {
            const hasAnyInstrument = ownedInstruments.length > 0;
            const hasPocHeme = ownedInstruments.some(i => i.catalogId === 'benchtop_poc_analyzer');
            const hasManualEsr = ownedInstruments.some(i => i.catalogId === 'manual_esr_rack');
            const hasAutoEsr = ownedInstruments.some(i => i.catalogId === 'automated_esr_analyzer');
            const hasUrineHcg = ownedInstruments.some(i => i.catalogId === 'urine_hcg_station');
            const hasUrinalysis = ownedInstruments.some(i => i.catalogId === 'urinalysis_dipstick_station');
            const hasRapidStrepFlu = ownedInstruments.some(i => i.catalogId === 'rapid_strep_flu_station');
            const hasMidRange = ownedInstruments.some(i => i.catalogId === 'mid_range_analyzer');
            const hasTopTier = ownedInstruments.some(i => i.catalogId === 'top_tier_analyzer');
            const hasNonWaived = ownedInstruments.some(i => !isWaivedInstrument(i));
            const hasUnverifiedNonWaived = ownedInstruments.some(i => !isWaivedInstrument(i) && i.verification !== 'Verified' && i.verification !== 'Complete');

            const isOnline = inst => inst.status === 'Online' && Boolean(inst.staffAssignmentId);
            const runningPocHeme = ownedInstruments.some(i => i.catalogId === 'benchtop_poc_analyzer' && isOnline(i));
            const runningManualEsr = ownedInstruments.some(i => i.catalogId === 'manual_esr_rack' && isOnline(i));
            const runningAutoEsr = ownedInstruments.some(i => i.catalogId === 'automated_esr_analyzer' && isOnline(i));
            const runningUrineHcg = ownedInstruments.some(i => i.catalogId === 'urine_hcg_station' && isOnline(i));
            const runningUrinalysis = ownedInstruments.some(i => i.catalogId === 'urinalysis_dipstick_station' && isOnline(i));
            const runningRapidStrepFlu = ownedInstruments.some(i => i.catalogId === 'rapid_strep_flu_station' && isOnline(i));
            const runningMidRange = ownedInstruments.some(i => i.catalogId === 'mid_range_analyzer' && isOnline(i));
            const runningTopTier = ownedInstruments.some(i => i.catalogId === 'top_tier_analyzer' && isOnline(i));
            const runningNonWaivedHeme = ownedInstruments.some(i => isModerateOrHighHematologyAnalyzer(i) && isOnline(i));
            const runningAnyHeme = runningPocHeme || runningNonWaivedHeme;
            const hasQcEnrolledHeme = ownedInstruments.some(i => isModerateOrHighHematologyAnalyzer(i) && Boolean(i.qcEnrolled));
            const hasPtEnrolledHeme = ownedInstruments.some(i => isModerateOrHighHematologyAnalyzer(i) && Boolean(i.ptEnrolled));
            const runningManualDiffs = Boolean(
                complianceState.complexity === 'high' &&
                complianceState.manualDiffEnabled &&
                runningNonWaivedHeme &&
                hasQualifiedHighComplexityStaff()
            );

            return {
                hasAnyInstrument,
                hasPocHeme,
                hasManualEsr,
                hasAutoEsr,
                hasUrineHcg,
                hasUrinalysis,
                hasRapidStrepFlu,
                hasMidRange,
                hasTopTier,
                hasNonWaived,
                hasOnlyWaived: hasAnyInstrument && !hasNonWaived,
                hasUnverifiedNonWaived,
                runningPocHeme,
                runningManualEsr,
                runningAutoEsr,
                runningUrineHcg,
                runningUrinalysis,
                runningRapidStrepFlu,
                runningMidRange,
                runningTopTier,
                runningNonWaivedHeme,
                runningAnyHeme,
                hasQcEnrolledHeme,
                hasPtEnrolledHeme,
                runningManualDiffs,
                day: currentDay
            };
        }
        function getVendorLabInventoryContext() {
            return getLabTestingContext();
        }
        function filterEligibleStatChatCases(cases, ctx = getLabTestingContext()) {
            return (cases || []).filter(item => (typeof item.isEligible === 'function' ? item.isEligible(ctx) : true));
        }

        const VENDOR_STATCHAT_SCENARIOS = [
            {
                id: 'vendor_starter_lab',
                title: 'Outfitting Your Starter Clinical Lab',
                isEligible: ctx => !ctx.hasAnyInstrument,
                steps: [
                    {
                        text: 'Hi Director — {VENDOR_NAME}, your instrument vendor representative! I see your lab floor doesn’t have any instruments installed yet. When launching on a starter budget under a CLIA Certificate of Waiver, what’s the smartest initial bench setup?',
                        choices: [
                            { text: 'Start with a CLIA-waived Benchtop POC Hematology Analyzer (and optionally snap a Waived Urine Pregnancy Test Bench next to it) staffed by an MLA while building revenue.', best: true, reply: 'Smart launch plan! A waived benchtop hematology analyzer gets patient testing running quickly under Certificate of Waiver while you build cash reserves for moderate-complexity expansion.' },
                            { text: 'Buy a $125,000 Top-Tier analyzer on Day 1 without a CLIA certificate or technical staff.', best: false, reply: 'You wouldn’t have the budget, CLIA complexity clearance, or qualified MLT/MLS staff to run a Top-Tier analyzer on Day 1 — starting with waived testing builds your foundation!' },
                            { text: 'Run patient CBCs before filing Form CMS-116 for any CLIA certificate.', best: false, reply: 'Every clinical lab must file Form CMS-116 and hold an active CLIA certificate before reporting any patient results!' },
                            { text: 'Skip hiring any laboratory personnel since analyzers run completely unattended.', best: false, reply: 'Even CLIA-waived benchtop instruments require trained personnel (at least an MLA) assigned to operate them and perform IFU checks.' }
                        ]
                    }
                ],
                takeaway: 'Starting with a CLIA-waived Benchtop POC Hematology Analyzer under a Certificate of Waiver (staffed by an MLA) lets a new lab generate immediate revenue before scaling to non-waived testing.'
            },
            {
                id: 'vendor_waived_poc_ifu',
                title: 'Waived POC Analyzer IFU & Send-Out Limits',
                isEligible: ctx => ctx.runningPocHeme && !ctx.hasNonWaived,
                steps: [
                    {
                        text: 'Hi Director — {VENDOR_NAME} checking in on your Benchtop POC Hematology Analyzer! Because it is a CLIA-waived unit, what is the single most important compliance rule for operating it day to day?',
                        choices: [
                            { text: 'Follow the manufacturer’s Instructions for Use (IFU) strictly without modification, run built-in checks, and route flagged abnormal specimens (25%) for reference send-out.', best: true, reply: 'Exactly right! Under a CLIA Certificate of Waiver, following the current manufacturer IFU to the letter — with zero off-label modifications — is the core legal requirement.' },
                            { text: 'Modify the analyzer settings to report full 5-part differentials so you never have to send specimens out.', best: false, reply: 'Modifying a waived test outside its manufacturer IFU immediately strips its waived status and turns it into an unvalidated High-Complexity LDT!' },
                            { text: 'Enroll it in mandatory Moderate-Complexity CAP Proficiency Testing before turning it on.', best: false, reply: 'External PT is required for non-waived regulated analytes — waived POC analyzers follow manufacturer IFU and built-in checks rather than mandatory external PT.' },
                            { text: 'Ignore abnormal flags on the screen and release every CBC automatically.', best: false, reply: 'Waived POC hematology analyzers flag abnormal samples specifically because they must be referred out for proper differential evaluation.' }
                        ]
                    }
                ],
                takeaway: 'CLIA-waived instruments must be operated strictly according to the manufacturer’s current Instructions for Use (IFU) without modification, with flagged abnormals routed appropriately.'
            },
            {
                id: 'vendor_waived_workcell_addon',
                title: 'Adding Waived Rapid Tests to Your Workcell',
                isEligible: ctx => ctx.runningPocHeme && (!ctx.hasUrineHcg || !ctx.hasUrinalysis || !ctx.hasRapidStrepFlu) && !ctx.hasNonWaived,
                steps: [
                    {
                        text: 'Hi Director — {VENDOR_NAME} checking in! You have your Benchtop POC Hematology Analyzer running, and your MLA still has spare shift capacity. If you snap waived rapid benches (Urine hCG, Urinalysis Dipstick, or Rapid Strep / Flu) next to your starter analyzer into a shared workcell, how does that affect staffing and CLIA compliance?',
                        choices: [
                            { text: 'Both waived benches are covered under your single Certificate of Waiver and can share 1 MLA’s shift capacity (within 100% shift load) for extra high-margin daily revenue.', best: true, reply: 'Spot on! One Certificate of Waiver covers all waived tests your lab performs, and linking low-load waived benches lets a single MLA cover both efficiently.' },
                            { text: 'You must apply for a separate CLIA Certificate of Waiver for every individual waived test you add.', best: false, reply: 'Good news — a single CLIA Certificate of Waiver covers all CLIA-waived tests performed at your facility (as long as you follow each test’s IFU)!' },
                            { text: 'Adding a waived urine pregnancy cassette requires upgrading to High Complexity and hiring an MLS.', best: false, reply: 'Qualitative urine hCG cassettes are CLIA-waived — an MLA can run them under your existing Certificate of Waiver.' },
                            { text: 'Waived benches can never be operated by the same MLA on the same shift.', best: false, reply: 'As long as total shift load stays within 100%, an MLA can efficiently run linked waived benches in a shared workcell!' }
                        ]
                    }
                ],
                takeaway: 'A single CLIA Certificate of Waiver covers multiple waived tests, and linking waived benches lets one MLA share shift capacity efficiently.'
            },
            {
                id: 'vendor_urine_hcg_lot_qc',
                title: 'Waived Urine Pregnancy Test Lot Controls',
                isEligible: ctx => ctx.runningUrineHcg,
                steps: [
                    {
                        text: 'Hi Director — {VENDOR_NAME} following up on your Waived Urine Pregnancy Test Bench! When a new lot number or shipment of qualitative urine hCG cassettes arrives, what does the manufacturer IFU require?',
                        choices: [
                            { text: 'Run external positive and negative controls with each new lot/shipment and confirm the internal procedural Control (C) line appears on every patient cassette.', best: true, reply: 'Perfect! Documenting new-lot external controls plus verifying the internal Control (C) line at the 3-minute read time keeps your waived hCG bench inspection-ready.' },
                            { text: 'Skip external controls entirely because the cassette has an internal line.', best: false, reply: 'Even with an internal procedural control line, manufacturer IFUs require external positive and negative controls whenever a new lot or shipment arrives!' },
                            { text: 'Read the cassette after 25 minutes so faint lines get darker.', best: false, reply: 'Reading a rapid lateral-flow cassette past the IFU read window causes false-positive evaporation lines — always honor the exact read timer!' },
                            { text: 'Report quantitative serum β-hCG numbers directly from the urine cassette.', best: false, reply: 'A waived urine hCG bench is strictly qualitative (Positive/Negative) — quantitative β-hCG requests must be sent out to a moderate/high-complexity lab.' }
                        ]
                    }
                ],
                takeaway: 'For waived urine hCG benches, follow IFU strictly: run external positive/negative controls on each new lot/shipment, obey the read timer, and confirm the internal Control (C) line.'
            },
            {
                id: 'vendor_mid_range_pitch',
                title: 'Planning Your Move Beyond Waived Testing',
                isEligible: ctx => ctx.runningPocHeme && !ctx.hasNonWaived && ctx.day >= 15,
                steps: [
                    {
                        text: 'Hi Director — {VENDOR_NAME} checking in! Since your lab currently runs only CLIA-waived testing, abnormal CBC send-outs are still trimming your margin. Before you install a Moderate-Complexity Mid-Range Hematology Analyzer, what has to be in place?',
                        choices: [
                            { text: 'Amend Form CMS-116 to Moderate (or High) Complexity, staff it with a qualified MLT or MLS, and complete 4-part verification, QC, PT enrollment, SOP sign-off, and LIS mapping.', best: true, reply: 'You’ve got the whole CLIA checklist nailed! Once your complexity certificate is upgraded and an MLT/MLS is ready, a Mid-Range analyzer slashes send-outs from 25% down to 10%.' },
                            { text: 'Just purchase the Mid-Range analyzer and plug it in under your existing Certificate of Waiver.', best: false, reply: 'Non-waived moderate-complexity analyzers cannot be run under a Certificate of Waiver — Form CMS-116 must be upgraded first!' },
                            { text: 'Keep your MLA as the sole operator of the Mid-Range analyzer to save on payroll.', best: false, reply: 'Under CLIA personnel standards, moderate-complexity testing requires qualified testing personnel (MLT/MLS) rather than an MLA.' },
                            { text: 'Skip method verification because the analyzer is already FDA-cleared.', best: false, reply: 'Even FDA-cleared non-waived instruments require in-house 4-part CLIA method verification (Accuracy, Precision, AMR, Reference Intervals) before patient testing!' }
                        ]
                    }
                ],
                takeaway: 'Moving from waived testing to a Mid-Range Hematology Analyzer requires upgrading CMS-116 complexity, hiring qualified MLT/MLS staff, and clearing verification, QC, PT, SOP, and LIS mapping.'
            },
            {
                id: 'vendor_nonwaived_verification',
                title: 'New Non-Waived Analyzer Verification Checklist',
                isEligible: ctx => ctx.hasUnverifiedNonWaived,
                steps: [
                    {
                        text: 'Hi Director — {VENDOR_NAME} here! Congratulations on installing your new non-waived hematology analyzer. Before reporting your first patient CBC on it, which four CLIA analytical verification studies are required for an unmodified FDA-cleared assay?',
                        choices: [
                            { text: 'Accuracy, Precision, Analytical Measurement Range (AMR / reportable range), and Reference Intervals.', best: true, reply: 'Spot on! Complete those four CLIA verification studies — along with QC, PT enrollment, SOP sign-off, and LIS mapping — and your analyzer will be ready to go live.' },
                            { text: 'Only a single normal donor sample to prove the analyzer powers on.', best: false, reply: 'A single sample never satisfies CLIA §493.1253 — you must formally verify Accuracy, Precision, AMR, and Reference Intervals before patient testing!' },
                            { text: 'Wait until your first Proficiency Testing survey arrives in 6 months before verifying.', best: false, reply: 'Method verification must be completed and approved by the Medical Director BEFORE reporting a single patient result!' },
                            { text: 'Skip verification if your vendor field engineer ran installation checks.', best: false, reply: 'Vendor installation checks don’t replace the laboratory’s own CLIA verification studies and Medical Director sign-off!' }
                        ]
                    }
                ],
                takeaway: 'Before bringing an unmodified FDA-cleared non-waived analyzer online, verify Accuracy, Precision, Analytical Measurement Range (AMR), and Reference Intervals.'
            },
            {
                id: 'vendor_pm_docs',
                title: 'Preventive Maintenance Documentation',
                isEligible: ctx => ctx.runningNonWaivedHeme,
                steps: [
                    {
                        text: 'Checking in from your hematology analyzer vendor team! Our field engineer just finished routine service on your non-waived hematology analyzer. How long should your laboratory retain preventive maintenance and QC records under CLIA/CAP?',
                        choices: [
                            { text: 'Retain instrument maintenance, function checks, and QC records for at least 2 years (or longer if required by state law or immunohematology/pathology rules).', best: true, reply: 'Spot on! Keeping at least 2 years of maintenance and QC logs ensures smooth sailing through your 2-year CAP reaccreditation cycle.' },
                            { text: 'Discard maintenance logs at the end of each week once QC passes.', best: false, reply: 'Inspectors review up to 2 years of continuous maintenance and QC records — tossing them weekly would trigger a major deficiency!' },
                            { text: 'Only keep records for 30 days.', best: false, reply: 'CLIA §493.1105 requires retaining general lab QC and instrument maintenance records for at least 2 years!' },
                            { text: 'Vendor engineers keep the only copy so the lab doesn’t need any records.', best: false, reply: 'The laboratory itself must maintain accessible service and maintenance documentation on-site (or electronically) for inspection!' }
                        ]
                    }
                ],
                takeaway: 'Under CLIA (42 CFR §493.1105), retain general laboratory QC and instrument maintenance/function-check records for at least 2 years.'
            },
            {
                id: 'vendor_reagent_rental',
                title: 'Capital Purchase vs. Reagent Rental',
                isEligible: ctx => ctx.runningMidRange && !ctx.hasTopTier,
                steps: [
                    {
                        text: 'Hi Director — {VENDOR_NAME}, your hematology analyzer vendor representative! Since you haven’t added a Top-Tier autoloader hematology analyzer yet, when you’re ready to scale up to higher daily CBC volume, how does a $0-upfront Reagent Rental plan compare to Capital Purchase ($125k upfront)?',
                        choices: [
                            { text: 'Reagent Rental preserves cash upfront ($0 capital) by rolling equipment & service into higher per-test reagent costs and a daily fee — great for cash flow when scaling early.', best: true, reply: 'Exactly right! Many growing labs start on Reagent Rental to avoid a $125k capital outlay, while high-volume labs with strong cash reserves save long-term via outright purchase.' },
                            { text: 'Reagent Rental means reagents and service contracts are completely free forever.', best: false, reply: 'Haha, I wish! Reagent Rental eliminates the upfront purchase price, but builds equipment + service recovery into a higher per-test reagent rate and daily commitment.' },
                            { text: 'Reagent Rental exempts the analyzer from CLIA method verification and PT.', best: false, reply: 'No matter how you finance an analyzer, CLIA verification, QC, PT, SOP, and LIS mapping requirements are 100% identical!' },
                            { text: 'Capital purchase forbids you from buying reagents later.', best: false, reply: 'Both models buy reagents — capital purchase just gives you a lower per-test reagent cost in exchange for paying for the hardware upfront.' }
                        ]
                    }
                ],
                takeaway: 'Reagent Rental trades higher per-test reagent/daily fees for $0 upfront capital outlay, whereas Capital Purchase lowers ongoing per-test costs when cash is available.'
            },
            {
                id: 'vendor_top_tier_autoloader',
                title: 'Top-Tier Autoloader Throughput & LIS Safeguards',
                isEligible: ctx => ctx.runningTopTier,
                steps: [
                    {
                        text: 'Hi Director — {VENDOR_NAME} checking in on your Top-Tier Hematology Analyzer! Now that you’re running high-throughput barcoded racks at up to 250–350 CBCs/day, what is the strongest safeguard against systematic reporting errors?',
                        choices: [
                            { text: 'Verified bi-directional LIS interface mapping, daily multi-level QC with strict Westgard hold rules, and defined morphologic flag/manual review criteria.', best: true, reply: 'A+ answer! High-throughput automation multiplies both speed and risk — verified LIS mapping, multi-level QC holds, and clear smear review criteria keep every batch safe.' },
                            { text: 'Turn off analyzer morphologic flags so barcoded racks finish faster without interruption.', best: false, reply: 'Suppressing morphologic flags could release undetected blasts or clumped platelets straight to the chart — never bypass review criteria for speed!' },
                            { text: 'Skip LIS mapping verification because barcode scanners never mis-map test codes.', best: false, reply: 'A single unverified LIS unit or reference-range mismatch on a 350-CBC/day autoloader could corrupt hundreds of patient charts in one shift!' },
                            { text: 'Run QC only once a month since autoloaders are self-calibrating.', best: false, reply: 'Non-waived hematology analyzers require at least two levels of external QC each day of patient testing regardless of autoloader automation!' }
                        ]
                    }
                ],
                takeaway: 'High-throughput autoloader hematology requires verified bi-directional LIS mapping, daily multi-level QC holds, and strict morphologic flag/manual review rules.'
            }
        ];

        function getEligibleVendorScenarios(ctx = getLabTestingContext()) {
            return filterEligibleStatChatCases(VENDOR_STATCHAT_SCENARIOS, ctx);
        }

        function getStatChatCaseById(caseId) {
            if (caseId === HEMATOLOGY_UPGRADE_REQUEST_CASE.id) return HEMATOLOGY_UPGRADE_REQUEST_CASE;
            if (caseId === HEMATOLOGY_NEW_SERVICE_REQUEST_CASE.id) return HEMATOLOGY_NEW_SERVICE_REQUEST_CASE;
            return HEMATOLOGY_CONSULT_CASES.find(c => c.id === caseId)
                || STAFF_STATCHAT_SCENARIOS.mla.find(c => c.id === caseId)
                || STAFF_STATCHAT_SCENARIOS.mlt.find(c => c.id === caseId)
                || STAFF_STATCHAT_SCENARIOS.mls.find(c => c.id === caseId)
                || VENDOR_STATCHAT_SCENARIOS.find(c => c.id === caseId)
                || null;
        }

        function getStatChatContacts() {
            const ctx = getLabTestingContext();
            const personas = ensureStatChatPersonas();
            const hemePersona = personas.clinician_hematology;
            const vendorPersona = personas.vendor_diagnostics;
            const hemeUnlock = getHematologyClinicianUnlockInfo();
            const hemeSubtitle = hemeUnlock.unlocked
                ? 'Hematology Service'
                : (hemeUnlock.hasAnalyzer
                    ? `Hematology · Active Day ${hemeUnlock.unlockDay}`
                    : 'Hematology · Needs Mod/High Analyzer');
            const contacts = [
                {
                    id: 'clinician_hematology',
                    kind: 'clinician',
                    name: hemePersona.displayName,
                    subtitle: hemeSubtitle,
                    badge: 'Clinician',
                    avatarHtml: getStatChatPersonaAvatarHtml(hemePersona, getHematologistPortraitSvg),
                    casePool: filterEligibleStatChatCases(HEMATOLOGY_CONSULT_CASES, ctx)
                }
            ];
            personnel.forEach(member => {
                const rolePool = STAFF_STATCHAT_SCENARIOS[member.roleId] || STAFF_STATCHAT_SCENARIOS.mlt;
                contacts.push({
                    id: member.id,
                    kind: 'staff',
                    roleId: member.roleId,
                    member,
                    name: getPersonnelDisplayName(member),
                    subtitle: getPersonnelShortLabel(member),
                    badge: 'Lab Staff',
                    avatarHtml: getPersonnelAvatarHtml(member),
                    casePool: filterEligibleStatChatCases(rolePool, ctx)
                });
            });
            contacts.push({
                id: 'vendor_diagnostics',
                kind: 'vendor',
                name: vendorPersona.displayName,
                subtitle: 'Instrument Vendor Rep',
                badge: 'Vendor',
                avatarHtml: getStatChatPersonaAvatarHtml(vendorPersona, getVendorPortraitSvg),
                casePool: getEligibleVendorScenarios(ctx)
            });
            return contacts;
        }

        function ensureStatChatThread(contactId) {
            statChatState.threads ||= {};
            if (!statChatState.threads[contactId]) {
                statChatState.threads[contactId] = {
                    id: contactId,
                    unread: false,
                    activeCaseId: null,
                    stepIndex: 0,
                    awaitingRetry: false,
                    messages: [],
                    lastUpdatedDay: currentDay
                };
            }
            return statChatState.threads[contactId];
        }

        function triggerStatChatIncoming(contactId, specificCaseId = null, { notifyFloor = true } = {}) {
            const contact = getStatChatContacts().find(c => c.id === contactId);
            if (!contact) return false;
            if (!specificCaseId && !contact.casePool?.length) return false;
            const thread = ensureStatChatThread(contactId);
            const completedSet = new Set(statChatState.completedCaseIds || []);
            let chosen = specificCaseId
                ? (contact.casePool.find(c => c.id === specificCaseId) || getStatChatCaseById(specificCaseId))
                : contact.casePool.find(c => !completedSet.has(c.id));
            if (!chosen && contact.casePool?.length) {
                chosen = contact.casePool[Math.floor(Math.random() * contact.casePool.length)];
            }
            if (!chosen) return false;

            thread.activeCaseId = chosen.id;
            thread.stepIndex = 0;
            thread.awaitingRetry = false;
            thread.unread = true;
            thread.lastUpdatedDay = currentDay;
            thread.messages.push({
                sender: 'them',
                text: formatStatChatTemplateText(chosen.steps[0].text),
                day: currentDay,
                caseId: chosen.id,
                caseTitle: chosen.title
            });
            if (thread.messages.length > 32) {
                thread.messages = thread.messages.slice(-32);
            }
            statChatState.lastIncomingDay = currentDay;

            if (notifyFloor) {
                const modalOpen = document.getElementById('clinical-services-modal')?.style.display === 'flex';
                if (!modalOpen || statChatState.activeThreadId !== contactId || activeClinicalServicesTab !== 'statchat') {
                    statChatState.floorNotifThreadId = contactId;
                } else {
                    thread.unread = false;
                }
            }
            updateStatChatBadge();
            renderStatChatFloorNotification();
            scheduleGameSave();
            return true;
        }

        function hasHemeUpgradeRequestBeenSent() {
            const hemeThread = statChatState.threads?.['clinician_hematology'];
            const upgradeIds = new Set([HEMATOLOGY_UPGRADE_REQUEST_CASE.id, HEMATOLOGY_NEW_SERVICE_REQUEST_CASE.id]);
            const upgradeTitles = new Set([HEMATOLOGY_UPGRADE_REQUEST_CASE.title, HEMATOLOGY_NEW_SERVICE_REQUEST_CASE.title]);
            return Boolean(
                (hemeThread?.activeCaseId && upgradeIds.has(hemeThread.activeCaseId)) ||
                (statChatState.completedCaseIds || []).some(id => upgradeIds.has(id)) ||
                hemeThread?.messages?.some(m => upgradeIds.has(m.caseId) || upgradeTitles.has(m.caseTitle))
            );
        }

        function hasHemeClinicalConsultBeenSent() {
            const hemeThread = statChatState.threads?.['clinician_hematology'];
            const consultIds = new Set(HEMATOLOGY_CONSULT_CASES.map(c => c.id));
            const consultTitles = new Set(HEMATOLOGY_CONSULT_CASES.map(c => c.title));
            return Boolean(
                (hemeThread?.activeCaseId && consultIds.has(hemeThread.activeCaseId)) ||
                (statChatState.completedCaseIds || []).some(id => consultIds.has(id)) ||
                hemeThread?.messages?.some(m => consultIds.has(m.caseId) || consultTitles.has(m.caseTitle))
            );
        }

        function ensureInitialStatChatMessage() {
            const hemeUnlock = getHematologyClinicianUnlockInfo();
            const hemeThread = statChatState.threads?.['clinician_hematology'];
            const ctx = getLabTestingContext();
            if (!hemeUnlock.hasAnalyzer && currentDay >= HEMATOLOGY_UPGRADE_REQUEST_DAY) {
                if (!hemeThread?.activeCaseId && !hasHemeUpgradeRequestBeenSent()) {
                    const requestCaseId = ctx.runningPocHeme
                        ? HEMATOLOGY_UPGRADE_REQUEST_CASE.id
                        : HEMATOLOGY_NEW_SERVICE_REQUEST_CASE.id;
                    triggerStatChatIncoming('clinician_hematology', requestCaseId, { notifyFloor: true });
                    return true;
                }
            }
            if (hemeUnlock.unlocked && ctx.runningNonWaivedHeme) {
                if (!hemeThread?.activeCaseId && !hasHemeClinicalConsultBeenSent()) {
                    triggerStatChatIncoming('clinician_hematology', 'heme_plt_clumping', { notifyFloor: true });
                    return true;
                }
            }
            return false;
        }

        function checkPeriodicStatChatMessages() {
            if (ensureInitialStatChatMessage()) return;
            const hemeUnlock = getHematologyClinicianUnlockInfo();
            const contacts = getStatChatContacts();
            const unreadCount = contacts.filter(c => statChatState.threads?.[c.id]?.unread).length;
            if (unreadCount >= 3) return;
            const daysSinceLast = currentDay - (statChatState.lastIncomingDay || 0);
            if (daysSinceLast < 2) return;

            // Only contacts with eligible scenarios matching tests/instruments currently running in the lab
            const completedSet = new Set(statChatState.completedCaseIds || []);
            const eligible = contacts.filter(c => {
                if (c.id === 'clinician_hematology' && !hemeUnlock.unlocked) return false;
                if (!c.casePool?.length) return false;
                if (!c.casePool.some(item => !completedSet.has(item.id))) return false;
                const t = statChatState.threads?.[c.id];
                if (t?.activeCaseId) return false; // Already has an unanswered question open
                return true;
            });
            if (!eligible.length) return;

            const shouldSend = daysSinceLast >= 4 || Math.random() < 0.45;
            if (!shouldSend) return;

            const staffEligible = eligible.filter(c => c.kind === 'staff');
            const pool = staffEligible.length && Math.random() < 0.65 ? staffEligible : eligible;
            const chosenContact = pool[Math.floor(Math.random() * pool.length)];
            if (chosenContact) {
                triggerStatChatIncoming(chosenContact.id, null, { notifyFloor: true });
            }
        }

        let liveStatChatNotifPayload = null;
        let isSendingLiveStatChat = false;

        function escapeStatChatHtml(value) {
            return String(value ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function formatLiveChatTime(ms) {
            if (!ms) return 'Just now';
            try {
                return new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
            } catch {
                return '';
            }
        }

        function getDirectorLoungeIconSvg() {
            return `<svg viewBox="0 0 64 64" class="pixel-avatar-svg" role="img" aria-label="Director Lounge" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="0" width="64" height="64" rx="8" fill="#0f172a"/>
                <rect x="0" y="0" width="64" height="64" rx="8" fill="#0e7490" opacity="0.22"/>
                <rect x="10" y="14" width="30" height="20" rx="4" fill="#38bdf8"/>
                <rect x="14" y="20" width="22" height="3" fill="#082f49"/>
                <rect x="14" y="26" width="14" height="3" fill="#082f49"/>
                <polygon points="16,34 22,34 14,41" fill="#38bdf8"/>
                <rect x="24" y="30" width="30" height="20" rx="4" fill="#4ade80"/>
                <rect x="28" y="36" width="22" height="3" fill="#052e16"/>
                <rect x="28" y="42" width="16" height="3" fill="#052e16"/>
                <polygon points="48,50 42,50 50,57" fill="#4ade80"/>
            </svg>`;
        }

        function getLiveChatSnapshot() {
            if (window.labCloud && typeof window.labCloud.getLiveChatState === 'function') {
                return window.labCloud.getLiveChatState();
            }
            return { signedIn: false, currentUid: null, currentUsername: 'Director', loungeMessages: [], loungeUnread: false, players: [], dmMessagesByChatId: {} };
        }

        function isLiveThreadId(threadId) {
            return threadId === 'live_lounge' || (typeof threadId === 'string' && threadId.startsWith('live_dm_'));
        }

        function getStatChatUnreadCount() {
            const contacts = getStatChatContacts();
            let total = contacts.reduce((sum, c) => sum + (statChatState.threads?.[c.id]?.unread ? 1 : 0), 0);
            const live = getLiveChatSnapshot();
            if (live.signedIn) {
                if (live.loungeUnread) total++;
                total += (live.players || []).filter(p => p.unread).length;
            }
            return total;
        }

        function updateStatChatBadge() {
            const badge = document.getElementById('statchat-alert-badge');
            if (!badge) return;
            const count = getStatChatUnreadCount();
            badge.hidden = count === 0;
            badge.textContent = String(count);
        }

        function dismissStatChatFloorNotification(event) {
            if (event) event.stopPropagation();
            statChatState.floorNotifThreadId = null;
            liveStatChatNotifPayload = null;
            renderStatChatFloorNotification();
        }

        function renderStatChatFloorNotification() {
            const box = document.getElementById('statchat-floor-notif');
            if (!box) return;

            if (liveStatChatNotifPayload) {
                const n = liveStatChatNotifPayload;
                const preview = (n.preview || '').length > 86 ? `${n.preview.slice(0, 86)}…` : (n.preview || '');
                box.hidden = false;
                box.innerHTML = `
                    <div class="statchat-notif-card statchat-notif-live" role="button" tabindex="0" onclick="openStatChatThread('${escapeStatChatHtml(n.threadId)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openStatChatThread('${escapeStatChatHtml(n.threadId)}');}">
                        <span class="statchat-notif-avatar">${n.avatarHtml}</span>
                        <div class="statchat-notif-body">
                            <div class="statchat-notif-top">
                                <span class="statchat-notif-kicker">LabTeams Live · ${escapeStatChatHtml(n.badge || 'Message')}</span>
                                <button type="button" class="statchat-notif-close" onclick="dismissStatChatFloorNotification(event)" aria-label="Dismiss notification">&times;</button>
                            </div>
                            <strong>${escapeStatChatHtml(n.senderName)}</strong>
                            <p>${escapeStatChatHtml(preview)}</p>
                            <span class="statchat-notif-cta">Click to reply live in LabTeams ▸</span>
                        </div>
                    </div>
                `;
                return;
            }

            const targetId = statChatState.floorNotifThreadId;
            if (!targetId) {
                box.hidden = true;
                box.innerHTML = '';
                return;
            }
            const contact = getStatChatContacts().find(c => c.id === targetId);
            const thread = statChatState.threads?.[targetId];
            if (!contact || !thread || !thread.messages?.length) {
                box.hidden = true;
                box.innerHTML = '';
                return;
            }
            const lastMsg = [...thread.messages].reverse().find(m => m.sender === 'them') || thread.messages[thread.messages.length - 1];
            const preview = (lastMsg?.text || '').length > 86 ? `${lastMsg.text.slice(0, 86)}…` : (lastMsg?.text || '');
            box.hidden = false;
            box.innerHTML = `
                <div class="statchat-notif-card" role="button" tabindex="0" onclick="openStatChatThread('${contact.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openStatChatThread('${contact.id}');}">
                    <span class="statchat-notif-avatar">${contact.avatarHtml}</span>
                    <div class="statchat-notif-body">
                        <div class="statchat-notif-top">
                            <span class="statchat-notif-kicker">LabTeams · ${contact.badge}</span>
                            <button type="button" class="statchat-notif-close" onclick="dismissStatChatFloorNotification(event)" aria-label="Dismiss notification">&times;</button>
                        </div>
                        <strong>${escapeStatChatHtml(contact.name)}</strong>
                        <p>${escapeStatChatHtml(preview)}</p>
                        <span class="statchat-notif-cta">Click to reply in LabTeams ▸</span>
                    </div>
                </div>
            `;
        }

        function activateStatChatThread(threadId) {
            statChatState.activeThreadId = threadId;
            if (isLiveThreadId(threadId)) {
                if (threadId.startsWith('live_dm_') && window.labCloud?.openDirectChatListener) {
                    window.labCloud.openDirectChatListener(threadId.slice('live_dm_'.length));
                } else if (window.labCloud?.markLiveChatRead) {
                    window.labCloud.markLiveChatRead(threadId);
                }
                if (liveStatChatNotifPayload?.threadId === threadId) {
                    liveStatChatNotifPayload = null;
                }
            } else {
                const thread = ensureStatChatThread(threadId);
                thread.unread = false;
                if (statChatState.floorNotifThreadId === threadId) {
                    statChatState.floorNotifThreadId = null;
                }
            }
        }

        function openStatChatThread(contactId) {
            if (activeInstrument) return;
            activeClinicalServicesTab = 'statchat';
            activateStatChatThread(contactId);
            if (window.labCloud?.refreshLivePlayers) {
                window.labCloud.refreshLivePlayers();
            }
            renderClinicalServicesModal();
            document.getElementById('clinical-services-modal').style.display = 'flex';
            updateStatChatBadge();
            renderStatChatFloorNotification();
            const log = document.getElementById('statchat-messages-log');
            if (log) log.scrollTop = log.scrollHeight;
            scheduleGameSave();
        }
        window.openStatChatThread = openStatChatThread;

        window.onLiveStatChatIncoming = payload => {
            if (!payload?.threadId) return;
            const modalOpen = document.getElementById('clinical-services-modal')?.style.display === 'flex';
            const viewingSame = modalOpen && activeClinicalServicesTab === 'statchat' && statChatState.activeThreadId === payload.threadId;
            if (viewingSame) {
                window.labCloud?.markLiveChatRead?.(payload.threadId);
            } else {
                liveStatChatNotifPayload = payload;
            }
            updateStatChatBadge();
            renderStatChatFloorNotification();
        };

        function buildLiveStatChatMessagesMarkup(threadId, live, activeDmPlayer) {
            const isGroup = threadId === 'live_lounge';
            const headerAvatar = isGroup
                ? `<div class="personnel-role-sprite" aria-hidden="true">${getDirectorLoungeIconSvg()}</div>`
                : `<div class="personnel-role-sprite" aria-hidden="true">${activeDmPlayer?.avatarSvg || ''}</div>`;
            const headerTitle = isGroup ? 'Director Lounge' : (activeDmPlayer?.username || 'Director');
            const liveMsgs = isGroup
                ? (live.loungeMessages || [])
                : (activeDmPlayer?.chatId ? (live.dmMessagesByChatId?.[activeDmPlayer.chatId] || []) : []);

            if (!live.signedIn) {
                return `<div class="statchat-empty-thread">
                        <span class="statchat-empty-avatar">${headerAvatar}</span>
                        <strong>Sign In to Use Live Player Chat</strong>
                        <p>Log in or create a free account to chat in real time inside the Director Lounge and send 1-on-1 Direct Messages to other signed-up players.</p>
                        <button type="button" class="compliance-action" onclick="closeClinicalServicesModal(); window.labCloud && window.labCloud.openAuthModal('login')">Log In / Sign Up</button>
                   </div>`;
            }
            if (!liveMsgs.length) {
                return `<div class="statchat-empty-thread">
                        <span class="statchat-empty-avatar">${headerAvatar}</span>
                        <strong>${escapeStatChatHtml(headerTitle)}</strong>
                        <p>${isGroup ? 'No messages in the Director Lounge yet. Say hello to fellow Lab Directors!' : `Start a private 1-on-1 conversation with ${escapeStatChatHtml(headerTitle)}.`}</p>
                   </div>`;
            }
            return liveMsgs.map(msg => {
                const isMe = msg.senderUid === live.currentUid;
                const avatarSvg = isMe
                    ? personnelRoleSprite('medical_director')
                    : `<div class="personnel-role-sprite" aria-hidden="true">${live.getAvatarSvgForUid ? live.getAvatarSvgForUid(msg.senderUid, `${msg.senderUsername} avatar`) : (activeDmPlayer?.avatarSvg || '')}</div>`;
                const senderLabel = isMe ? `${live.currentUsername} (You)` : msg.senderUsername;
                return `
                    <div class="statchat-msg ${isMe ? 'from-me' : 'from-them'}">
                        <span class="statchat-msg-avatar">${avatarSvg}</span>
                        <div class="statchat-msg-bubble">
                            <div class="statchat-msg-head">
                                <strong>${escapeStatChatHtml(senderLabel)}</strong>
                                <span>${escapeStatChatHtml(formatLiveChatTime(msg.createdAtMs))}</span>
                            </div>
                            <p>${escapeStatChatHtml(msg.text)}</p>
                        </div>
                    </div>`;
            }).join('');
        }

        function buildStatChatFolderListMarkup(contacts, live, livePlayersSorted) {
            const loungeTabHtml = `
                <div class="statchat-section-label">Live Channels</div>
                <button type="button" class="statchat-folder-tab ${statChatState.activeThreadId === 'live_lounge' ? 'active' : ''} ${live.loungeUnread ? 'unread' : ''}" onclick="selectStatChatFolder('live_lounge')">
                    <span class="statchat-tab-avatar"><div class="personnel-role-sprite" aria-hidden="true">${getDirectorLoungeIconSvg()}</div></span>
                    <span class="statchat-tab-meta">
                        <strong>Director Lounge</strong>
                        <small>All signed-up players</small>
                    </span>
                    ${live.loungeUnread ? '<span class="statchat-unread-dot" title="New message"></span>' : ''}
                </button>`;

            const directorsSectionHtml = `
                <div class="statchat-section-label">Other Directors (${livePlayersSorted.length})</div>
                ${live.signedIn
                    ? (livePlayersSorted.length
                        ? livePlayersSorted.map(p => {
                            const tid = `live_dm_${p.uid}`;
                            const isActive = statChatState.activeThreadId === tid;
                            return `
                                <button type="button" class="statchat-folder-tab ${isActive ? 'active' : ''} ${p.unread ? 'unread' : ''}" onclick="selectStatChatFolder('${escapeStatChatHtml(tid)}')">
                                    <span class="statchat-tab-avatar"><div class="personnel-role-sprite" aria-hidden="true">${p.avatarSvg}</div></span>
                                    <span class="statchat-tab-meta">
                                        <strong>${escapeStatChatHtml(p.username)}</strong>
                                        <small>Day ${p.currentDay} · ${p.totalScore.toLocaleString()} pts</small>
                                    </span>
                                    ${p.unread ? '<span class="statchat-unread-dot" title="Unread DM"></span>' : ''}
                                </button>`;
                        }).join('')
                        : '<div class="statchat-sidebar-empty">No other signed-up players yet.</div>')
                    : '<button type="button" class="statchat-signin-pill" onclick="closeClinicalServicesModal(); window.labCloud && window.labCloud.openAuthModal(\'login\')">Log in to message players</button>'}`;

            const sortedNpcContacts = [...contacts].sort((a, b) => {
                const aUnread = statChatState.threads?.[a.id]?.unread ? 1 : 0;
                const bUnread = statChatState.threads?.[b.id]?.unread ? 1 : 0;
                if (aUnread !== bUnread) return bUnread - aUnread;
                const aActive = statChatState.threads?.[a.id]?.activeCaseId ? 1 : 0;
                const bActive = statChatState.threads?.[b.id]?.activeCaseId ? 1 : 0;
                if (aActive !== bActive) return bActive - aActive;
                return 0;
            });

            const npcSectionHtml = `
                <div class="statchat-section-label">Lab &amp; Clinical Teams</div>
                ${sortedNpcContacts.map(contact => {
                    const t = statChatState.threads?.[contact.id];
                    const isActive = contact.id === statChatState.activeThreadId;
                    const hasUnread = Boolean(t?.unread);
                    const hasPending = Boolean(t?.activeCaseId);
                    return `
                        <button type="button" class="statchat-folder-tab ${isActive ? 'active' : ''} ${hasUnread ? 'unread' : ''}" onclick="selectStatChatFolder('${contact.id}')">
                            <span class="statchat-tab-avatar">${contact.avatarHtml}</span>
                            <span class="statchat-tab-meta">
                                <strong>${escapeStatChatHtml(contact.name)}</strong>
                                <small>${escapeStatChatHtml(contact.subtitle)}</small>
                            </span>
                            ${hasUnread ? '<span class="statchat-unread-dot" title="Unread message"></span>' : hasPending ? '<span class="statchat-pending-dot" title="Awaiting reply"></span>' : ''}
                        </button>`;
                }).join('')}`;

            return `${loungeTabHtml}${directorsSectionHtml}${npcSectionHtml}`;
        }

        window.onLiveStatChatUpdated = () => {
            updateStatChatBadge();
            renderStatChatFloorNotification();
            const modalOpen = document.getElementById('clinical-services-modal')?.style.display === 'flex';
            if (!modalOpen || activeClinicalServicesTab !== 'statchat') return;

            const threadId = statChatState.activeThreadId;
            if (isLiveThreadId(threadId)) {
                window.labCloud?.markLiveChatRead?.(threadId);
                updateStatChatBadge();
                const logEl = document.getElementById('statchat-messages-log');
                const inputEl = document.getElementById('statchat-live-input');
                const folderListEl = document.getElementById('statchat-folder-list');
                const live = getLiveChatSnapshot();
                if (logEl && inputEl && live.signedIn) {
                    const livePlayersSorted = [...(live.players || [])].sort((a, b) =>
                        (b.unread ? 1 : 0) - (a.unread ? 1 : 0) ||
                        (b.updatedAtMs || 0) - (a.updatedAtMs || 0) ||
                        a.username.localeCompare(b.username)
                    );
                    const activeDmPlayer = threadId.startsWith('live_dm_')
                        ? livePlayersSorted.find(p => p.uid === threadId.slice('live_dm_'.length))
                        : null;
                    if (threadId === 'live_lounge' || activeDmPlayer) {
                        if (folderListEl) {
                            folderListEl.innerHTML = buildStatChatFolderListMarkup(getStatChatContacts(), live, livePlayersSorted);
                        }
                        logEl.innerHTML = buildLiveStatChatMessagesMarkup(threadId, live, activeDmPlayer);
                        logEl.scrollTop = logEl.scrollHeight;
                        return;
                    }
                }
            }
            renderClinicalServicesModal();
            const log = document.getElementById('statchat-messages-log');
            if (log) log.scrollTop = log.scrollHeight;
        };

        async function submitLiveStatChatMessage(event, threadId) {
            if (event) event.preventDefault();
            if (isSendingLiveStatChat || !window.labCloud) return false;
            const input = document.getElementById('statchat-live-input');
            const errEl = document.getElementById('statchat-live-error');
            const text = (input?.value || '').trim();
            if (!text) return false;
            if (errEl) { errEl.hidden = true; errEl.textContent = ''; }
            if (input) input.value = '';
            isSendingLiveStatChat = true;
            const sendBtn = document.getElementById('statchat-live-send-btn');
            if (sendBtn) sendBtn.disabled = true;
            try {
                if (threadId === 'live_lounge') {
                    await window.labCloud.sendLoungeMessage(text);
                } else if (threadId.startsWith('live_dm_')) {
                    const otherUid = threadId.slice('live_dm_'.length);
                    await window.labCloud.sendDirectMessage(otherUid, text);
                }
            } catch (error) {
                console.error('Failed to send LabTeams message:', error);
                const curInput = document.getElementById('statchat-live-input');
                if (curInput && !curInput.value) curInput.value = text;
                const curErr = document.getElementById('statchat-live-error');
                if (curErr) {
                    curErr.hidden = false;
                    curErr.textContent = error?.message || 'Unable to send message right now. Check that you are signed in.';
                }
            } finally {
                isSendingLiveStatChat = false;
                const curSend = document.getElementById('statchat-live-send-btn');
                if (curSend) curSend.disabled = false;
                document.getElementById('statchat-live-input')?.focus();
            }
            return false;
        }

        function openClinicalServicesModal() {
            if (activeInstrument) return;
            activeClinicalServicesTab = 'statchat';
            if (window.labCloud?.refreshLivePlayers) {
                window.labCloud.refreshLivePlayers();
            }
            const live = getLiveChatSnapshot();
            const contacts = getStatChatContacts();
            const unreadLiveDm = live.signedIn ? (live.players || []).find(p => p.unread) : null;
            const unreadNpc = contacts.find(c => statChatState.threads?.[c.id]?.unread);
            if (liveStatChatNotifPayload?.threadId) {
                statChatState.activeThreadId = liveStatChatNotifPayload.threadId;
            } else if (unreadLiveDm) {
                statChatState.activeThreadId = `live_dm_${unreadLiveDm.uid}`;
            } else if (live.signedIn && live.loungeUnread) {
                statChatState.activeThreadId = 'live_lounge';
            } else if (unreadNpc) {
                statChatState.activeThreadId = unreadNpc.id;
            } else if (!isLiveThreadId(statChatState.activeThreadId) && !contacts.some(c => c.id === statChatState.activeThreadId)) {
                statChatState.activeThreadId = 'clinician_hematology';
            }
            activateStatChatThread(statChatState.activeThreadId);
            renderClinicalServicesModal();
            document.getElementById('clinical-services-modal').style.display = 'flex';
            updateStatChatBadge();
            renderStatChatFloorNotification();
            const log = document.getElementById('statchat-messages-log');
            if (log) log.scrollTop = log.scrollHeight;
        }
        function closeClinicalServicesModal() {
            document.getElementById('clinical-services-modal').style.display = 'none';
        }
        function toggleStatChatOperationsView() {
            activeClinicalServicesTab = activeClinicalServicesTab === 'operations' ? 'statchat' : 'operations';
            renderClinicalServicesModal();
        }
        function selectStatChatFolder(contactId) {
            activateStatChatThread(contactId);
            renderClinicalServicesModal();
            updateStatChatBadge();
            renderStatChatFloorNotification();
            const log = document.getElementById('statchat-messages-log');
            if (log) log.scrollTop = log.scrollHeight;
            scheduleGameSave();
        }
        function selectStatChatReply(contactId, choiceIndex) {
            const thread = ensureStatChatThread(contactId);
            const activeCase = getStatChatCaseById(thread.activeCaseId);
            const step = activeCase?.steps[thread.stepIndex];
            const choice = step?.choices[choiceIndex];
            if (!activeCase || !choice) return;

            thread.messages.push({
                sender: 'me',
                text: formatStatChatTemplateText(choice.text),
                day: currentDay
            });
            thread.messages.push({
                sender: 'them',
                text: formatStatChatTemplateText(choice.reply),
                day: currentDay,
                tone: choice.best ? 'positive' : 'nudge'
            });
            thread.lastUpdatedDay = currentDay;
            thread.unread = false;

            if (choice.best) {
                thread.awaitingRetry = false;
                if (thread.stepIndex + 1 < activeCase.steps.length) {
                    thread.stepIndex++;
                    thread.messages.push({
                        sender: 'them',
                        text: formatStatChatTemplateText(activeCase.steps[thread.stepIndex].text),
                        day: currentDay
                    });
                } else {
                    thread.activeCaseId = null;
                    thread.stepIndex = 0;
                    thread.lastTakeaway = activeCase.takeaway;
                    statChatState.completedCaseIds ||= [];
                    if (!statChatState.completedCaseIds.includes(activeCase.id)) {
                        statChatState.completedCaseIds.push(activeCase.id);
                    }
                    if (!completedClinicalConsults.includes(activeCase.id)) {
                        completedClinicalConsults.push(activeCase.id);
                    }
                }
            } else {
                thread.awaitingRetry = true;
            }
            if (thread.messages.length > 32) {
                thread.messages = thread.messages.slice(-32);
            }
            renderClinicalServicesModal();
            updateStatChatBadge();
            const log = document.getElementById('statchat-messages-log');
            if (log) log.scrollTop = log.scrollHeight;
            scheduleGameSave();
        }
        function requestNewStatChatMessage(contactId) {
            if (contactId === 'clinician_hematology' && !getHematologyClinicianUnlockInfo().unlocked) {
                return;
            }
            triggerStatChatIncoming(contactId, null, { notifyFloor: false });
            const thread = ensureStatChatThread(contactId);
            thread.unread = false;
            renderClinicalServicesModal();
            updateStatChatBadge();
            const log = document.getElementById('statchat-messages-log');
            if (log) log.scrollTop = log.scrollHeight;
        }
        function toggleManualDifferentials() {
            if (complianceState.complexity !== 'high') {
                alert('In-house manual differentials are High Complexity testing. Upgrade your CLIA certificate to High Complexity in Laboratory Compliance first.');
                return;
            }
            if (!hasQualifiedHighComplexityStaff()) {
                alert('Hire an MLS to perform High Complexity in-house manual differentials.');
                return;
            }
            complianceState.manualDiffEnabled = !complianceState.manualDiffEnabled;
            renderClinicalServicesModal();
            if (document.getElementById('sendouts-modal')?.style.display === 'flex') renderSendOutsModal();
            updateUI();
        }
        function renderClinicalServicesModal() {
            const container = document.getElementById('clinical-services-content');
            const toggleBtn = document.getElementById('statchat-ops-toggle-btn');
            const titleEl = document.getElementById('clinical-services-title');
            if (!container) return;

            if (toggleBtn) {
                toggleBtn.textContent = activeClinicalServicesTab === 'operations'
                    ? '← Back to LabTeams'
                    : 'Lab Operations & Manual Diffs';
            }
            if (titleEl) {
                titleEl.textContent = activeClinicalServicesTab === 'operations'
                    ? 'Lab Operations & Manual Differentials'
                    : 'LabTeams';
            }

            if (activeClinicalServicesTab === 'operations') {
                const fin = calculateDailyFinancials();
                const canEnableDiff = complianceState.complexity === 'high' && hasQualifiedHighComplexityStaff();
                container.innerHTML = `
                    <div class="statchat-ops-scroll">
                        <div class="scoreboard-summary">
                            <div class="scoreboard-kpi"><span>Daily Test Volume</span><strong>${fin.totalVolume} / day</strong></div>
                            <div class="scoreboard-kpi"><span>CBC Reimbursement</span><strong>$${fin.cbcRate.toFixed(2)}</strong></div>
                            <div class="scoreboard-kpi"><span>Daily Gross Revenue</span><strong>+$${fin.grossRevenue.toFixed(2)}</strong></div>
                            <div class="scoreboard-kpi"><span>Daily Net Margin</span><strong style="color:${fin.dailyNet >= 0 ? 'var(--positive-color)' : 'var(--negative-color)'}">${fin.dailyNet >= 0 ? '+' : '-'}$${Math.abs(fin.dailyNet).toFixed(2)}</strong></div>
                        </div>
                        ${!complianceState.certificate ? '<div class="instrument-readiness-warning">File CMS-116 in <strong>Compliance</strong> to obtain your CLIA certificate before patient testing can generate revenue.</div>' : ''}
                        <div class="compliance-section">
                            <h3>In-House Manual Differentials (High Complexity)</h3>
                            <div class="compliance-status">
                                <div>
                                    <strong>${fin.manualDiffActive ? 'Active · Low Send-Out Loss (1–2%)' : 'Inactive · Abnormal Diffs Sent Out'}</strong>
                                    <p class="devtools-note">${canEnableDiff ? 'Perform microscopic manual differentials in-house to slash abnormal send-out losses on non-waived analyzers.' : 'Requires High Complexity CLIA certificate and at least one MLS on staff.'}</p>
                                </div>
                                <button class="compliance-action" ${!canEnableDiff ? 'disabled' : ''} onclick="toggleManualDifferentials()">${complianceState.manualDiffEnabled ? 'Disable Manual Diffs' : 'Enable In-House Manual Diffs'}</button>
                            </div>
                        </div>
                        <div class="compliance-section">
                            <h3>Analyzer Throughput &amp; Bottlenecks</h3>
                            ${fin.analyzerBreakdown.length ? `
                                <div class="board-table-wrap">
                                    <table class="scoreboard-table">
                                        <thead><tr><th>Analyzer</th><th>Status</th><th>Staff</th><th>Machine Cap</th><th>Staff Cap</th><th>Daily Volume</th><th>Send-Outs</th></tr></thead>
                                        <tbody>
                                            ${fin.analyzerBreakdown.map(row => `
                                                <tr>
                                                    <td><strong class="instrument-name-with-tier"><span class="complexity-dot ${row.complexityDotClass}" title="${row.complexityLabel}"></span>${row.name}</strong>${row.isRental ? ' <span class="rental-pill">Rental</span>' : ''}</td>
                                                    <td><span class="status-badge ${getBadgeClass(row.status)}">${row.status}</span></td>
                                                    <td>${row.workerTitle}</td>
                                                    <td>${row.machineCapacity}/day</td>
                                                    <td>${row.staffCapacity ? `${row.staffCapacity}/day` : '—'}</td>
                                                    <td><strong>${row.volume}/day</strong></td>
                                                    <td>${row.sendOutCount}/day (${Math.round(row.sendOutRate * 100)}%)</td>
                                                </tr>
                                            `).join('')}
                                        </tbody>
                                    </table>
                                </div>
                            ` : '<p class="devtools-note">No analyzers purchased yet. Open Purchase Catalogue to buy your starter Benchtop POC Hematology Analyzer.</p>'}
                        </div>
                    </div>
                `;
                return;
            }

            const contacts = getStatChatContacts();
            const live = getLiveChatSnapshot();
            const livePlayersSorted = [...(live.players || [])].sort((a, b) =>
                (b.unread ? 1 : 0) - (a.unread ? 1 : 0) ||
                (b.updatedAtMs || 0) - (a.updatedAtMs || 0) ||
                a.username.localeCompare(b.username)
            );

            // Validate active thread id
            const activeThreadId = statChatState.activeThreadId;
            const isLounge = activeThreadId === 'live_lounge';
            const isLiveDm = typeof activeThreadId === 'string' && activeThreadId.startsWith('live_dm_');
            const activeDmUid = isLiveDm ? activeThreadId.slice('live_dm_'.length) : null;
            const activeDmPlayer = isLiveDm ? livePlayersSorted.find(p => p.uid === activeDmUid) : null;

            if (!isLounge && !activeDmPlayer && !contacts.some(c => c.id === activeThreadId)) {
                statChatState.activeThreadId = contacts[0]?.id || 'clinician_hematology';
            }

            const folderListHtml = buildStatChatFolderListMarkup(contacts, live, livePlayersSorted);

            let rightPaneHtml = '';

            if (statChatState.activeThreadId === 'live_lounge' || activeDmPlayer) {
                const isGroup = statChatState.activeThreadId === 'live_lounge';
                const headerAvatar = isGroup
                    ? `<div class="personnel-role-sprite" aria-hidden="true">${getDirectorLoungeIconSvg()}</div>`
                    : `<div class="personnel-role-sprite" aria-hidden="true">${activeDmPlayer.avatarSvg}</div>`;
                const headerTitle = isGroup ? 'Director Lounge' : activeDmPlayer.username;
                const headerSub = isGroup
                    ? 'Shared live group chat · All signed-up Lab Directors'
                    : `Direct Message · Day ${activeDmPlayer.currentDay} · ${activeDmPlayer.certificateLabel} · ${activeDmPlayer.totalScore.toLocaleString()} pts`;

                const liveMsgsHtml = buildLiveStatChatMessagesMarkup(statChatState.activeThreadId, live, activeDmPlayer);

                const composerHtml = live.signedIn
                    ? `
                        <form class="statchat-live-composer" onsubmit="return submitLiveStatChatMessage(event, '${escapeStatChatHtml(statChatState.activeThreadId)}')">
                            <div class="statchat-live-error" id="statchat-live-error" hidden></div>
                            <div class="statchat-live-input-row">
                                <input type="text" id="statchat-live-input" class="statchat-live-input" maxlength="500" autocomplete="off" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();submitLiveStatChatMessage(null,'${escapeStatChatHtml(statChatState.activeThreadId)}');}" placeholder="${isGroup ? 'Message everyone in Director Lounge...' : `Message ${escapeStatChatHtml(activeDmPlayer.username)}...`}">
                                <button type="button" id="statchat-live-send-btn" class="compliance-action statchat-live-send-btn" onclick="submitLiveStatChatMessage(null, '${escapeStatChatHtml(statChatState.activeThreadId)}')">Send</button>
                            </div>
                            <span class="statchat-phi-note">Training simulator chat · Do not enter real patient information (PHI).</span>
                        </form>`
                    : '';

                rightPaneHtml = `
                    <header class="statchat-thread-header">
                        <div class="statchat-thread-person">
                            <span class="statchat-thread-avatar">${headerAvatar}</span>
                            <div>
                                <h3>${escapeStatChatHtml(headerTitle)}</h3>
                                <span>${escapeStatChatHtml(headerSub)}</span>
                            </div>
                        </div>
                        <span class="status-badge badge-pass">${isGroup ? 'Live Group' : 'Private 1-on-1'}</span>
                    </header>
                    <div class="statchat-messages-log" id="statchat-messages-log">${liveMsgsHtml}</div>
                    ${composerHtml}`;
            } else {
                const activeContact = contacts.find(c => c.id === statChatState.activeThreadId) || contacts[0];
                const activeThread = ensureStatChatThread(activeContact.id);
                const activeCase = getStatChatCaseById(activeThread.activeCaseId);
                const currentStep = activeCase?.steps[activeThread.stepIndex] || null;
                const hemeUnlock = activeContact.id === 'clinician_hematology' ? getHematologyClinicianUnlockInfo() : null;
                const isHemeLocked = Boolean(hemeUnlock && !hemeUnlock.unlocked);
                const hasEligibleCases = Boolean(activeContact.casePool && activeContact.casePool.length > 0);

                const emptyThreadHtml = isHemeLocked
                    ? `<div class="statchat-empty-thread">
                            <span class="statchat-empty-avatar">${activeContact.avatarHtml}</span>
                            <strong>${escapeStatChatHtml(activeContact.name)}</strong>
                            <p>${hemeUnlock.hasAnalyzer
                                ? `Your Moderate/High-Complexity Hematology Analyzer was installed on Day ${hemeUnlock.installedDay}. ${escapeStatChatHtml(activeContact.name)} will begin sending Hematology LabTeams messages on <strong>Day ${hemeUnlock.unlockDay}</strong> (${hemeUnlock.daysRemaining} day${hemeUnlock.daysRemaining === 1 ? '' : 's'} remaining) once your analyzer is Online.`
                                : `${escapeStatChatHtml(activeContact.name)} (Hematology Service) will begin sending clinical consults via LabTeams <strong>30 days after</strong> you install a Moderate- or High-Complexity Hematology Analyzer (Mid-Range or Top-Tier).`}</p>
                       </div>`
                    : !hasEligibleCases
                        ? `<div class="statchat-empty-thread">
                                <span class="statchat-empty-avatar">${activeContact.avatarHtml}</span>
                                <strong>${escapeStatChatHtml(activeContact.name)}</strong>
                                <p>No active bench questions right now. ${escapeStatChatHtml(activeContact.name)} will message you once relevant testing is Online and running in your laboratory.</p>
                           </div>`
                        : `<div class="statchat-empty-thread">
                                <span class="statchat-empty-avatar">${activeContact.avatarHtml}</span>
                                <strong>${escapeStatChatHtml(activeContact.name)}</strong>
                                <p>No messages yet from ${escapeStatChatHtml(activeContact.name)}. They will message you periodically as lab situations arise, or you can check in now.</p>
                                <button type="button" class="compliance-action" onclick="requestNewStatChatMessage('${activeContact.id}')">Check In with ${escapeStatChatHtml(activeContact.name.split(' ')[0])}</button>
                           </div>`;

                const messagesHtml = activeThread.messages.length
                    ? activeThread.messages.map(msg => {
                        const isMe = msg.sender === 'me';
                        const avatarHtml = isMe ? personnelRoleSprite('medical_director') : activeContact.avatarHtml;
                        const senderName = isMe ? 'Medical Director (You)' : activeContact.name;
                        const toneClass = msg.tone === 'positive' ? ' tone-positive' : msg.tone === 'nudge' ? ' tone-nudge' : '';
                        const topicHeader = msg.caseTitle ? `<span class="statchat-case-banner">RE: ${escapeStatChatHtml(msg.caseTitle)}</span>` : '';
                        return `
                            <div class="statchat-msg ${isMe ? 'from-me' : 'from-them'}${toneClass}">
                                <span class="statchat-msg-avatar">${avatarHtml}</span>
                                <div class="statchat-msg-bubble">
                                    <div class="statchat-msg-head">
                                        <strong>${escapeStatChatHtml(senderName)}</strong>
                                        <span>Day ${msg.day ?? currentDay}</span>
                                    </div>
                                    ${topicHeader}
                                    <p>${escapeStatChatHtml(msg.text)}</p>
                                </div>
                            </div>`;
                    }).join('')
                    : emptyThreadHtml;

                const replyComposerHtml = currentStep
                    ? `
                        <div class="statchat-reply-dock">
                            <div class="statchat-reply-label">${activeThread.awaitingRetry ? `Try another reply to ${escapeStatChatHtml(activeContact.name)}:` : `Select your reply to ${escapeStatChatHtml(activeContact.name)}:`}</div>
                            <div class="statchat-choices-grid">
                                ${currentStep.choices.map((choice, idx) => `
                                    <button type="button" class="statchat-choice-btn" onclick="selectStatChatReply('${activeContact.id}', ${idx})">
                                        <span class="consult-choice-letter">${String.fromCharCode(65 + idx)}</span>
                                        <span>${escapeStatChatHtml(choice.text)}</span>
                                    </button>`).join('')}
                            </div>
                        </div>`
                    : (isHemeLocked
                        ? `
                        <div class="statchat-caughtup-bar">
                            <div>
                                ${activeThread.lastTakeaway ? `<span class="statchat-takeaway-inline"><strong>✓ Takeaway:</strong> ${escapeStatChatHtml(activeThread.lastTakeaway)}</span> ` : ''}<span class="devtools-note" style="margin:0;">${hemeUnlock.hasAnalyzer
                                    ? `Routine Hematology LabTeams consults unlock on Day ${hemeUnlock.unlockDay} (30 days after analyzer installation).`
                                    : 'Install a Moderate- or High-Complexity Hematology Analyzer to start the 30-day countdown for routine Hematology clinical consults.'}</span>
                            </div>
                        </div>`
                        : `
                        <div class="statchat-caughtup-bar">
                            <div>
                                ${activeThread.lastTakeaway ? `<span class="statchat-takeaway-inline"><strong>✓ Takeaway:</strong> ${escapeStatChatHtml(activeThread.lastTakeaway)}</span>` : `<span class="devtools-note" style="margin:0;">No open question from ${escapeStatChatHtml(activeContact.name)} right now.</span>`}
                            </div>
                            ${hasEligibleCases ? `<button type="button" class="compliance-action" onclick="requestNewStatChatMessage('${activeContact.id}')">New Message / Check In</button>` : ''}
                        </div>`);

                rightPaneHtml = `
                    <header class="statchat-thread-header">
                        <div class="statchat-thread-person">
                            <span class="statchat-thread-avatar">${activeContact.avatarHtml}</span>
                            <div>
                                <h3>${escapeStatChatHtml(activeContact.name)}</h3>
                                <span>${escapeStatChatHtml(activeContact.badge)} · ${escapeStatChatHtml(activeContact.subtitle)}</span>
                            </div>
                        </div>
                        ${activeCase
                            ? `<span class="statchat-active-topic">${escapeStatChatHtml(activeCase.title)}</span>`
                            : (isHemeLocked
                                ? `<span class="status-badge badge-pending">${hemeUnlock.hasAnalyzer ? `Unlocks Day ${hemeUnlock.unlockDay}` : 'Pending Mod/High Analyzer'}</span>`
                                : '<span class="status-badge badge-pass">Caught Up</span>')}
                    </header>
                    <div class="statchat-messages-log" id="statchat-messages-log">${messagesHtml}</div>
                    ${replyComposerHtml}`;
            }

            container.innerHTML = `
                <div class="statchat-shell">
                    <aside class="statchat-sidebar" aria-label="LabTeams contacts">
                        <div class="statchat-sidebar-title">LabTeams Inbox</div>
                        <div class="statchat-folder-list" id="statchat-folder-list">
                            ${folderListHtml}
                        </div>
                    </aside>
                    <section class="statchat-main" aria-label="LabTeams conversation">
                        ${rightPaneHtml}
                    </section>
                </div>
            `;
        }

        function openSendOutsModal() {
            if (activeInstrument) return;
            renderSendOutsModal();
            document.getElementById('sendouts-modal').style.display = 'flex';
        }
        function closeSendOutsModal() {
            document.getElementById('sendouts-modal').style.display = 'none';
        }
        function renderSendOutsModal() {
            const container = document.getElementById('sendouts-content');
            if (!container) return;
            const fin = calculateDailyFinancials();
            container.innerHTML = `
                <div class="scoreboard-summary">
                    <div class="scoreboard-kpi"><span>Daily Send-Outs</span><strong>${fin.sendOutCount} / day</strong></div>
                    <div class="scoreboard-kpi"><span>Daily Send-Out Loss</span><strong style="color:var(--negative-color)">-$${fin.sendOutCost.toFixed(2)}</strong></div>
                    <div class="scoreboard-kpi"><span>Lifetime Sent Out</span><strong>${cumulativeSendOutCount.toLocaleString()}</strong></div>
                    <div class="scoreboard-kpi"><span>Lifetime Loss</span><strong style="color:var(--negative-color)">-$${Math.round(cumulativeSendOutCost).toLocaleString()}</strong></div>
                </div>
                <div class="compliance-section">
                    <h3>Why Abnormal Send-Outs Hurt Starter Margins</h3>
                    <p class="devtools-note">Every abnormal CBC that exceeds your analyzer's capability costs <strong>$${gameConfig.sendOutCostPerSpecimen.toFixed(2)}</strong> in reference-lab send-out fees:</p>
                    <ul class="sendout-tier-list">
                        <li><strong>Tier 1 · Benchtop POC Hematology Analyzer (CLIA-Waived):</strong> <strong>25%</strong> abnormal send-out rate (no 5-part diff or slide review).</li>
                        <li><strong>Tier 2 · Mid-Range Hematology Analyzer (Moderate):</strong> Cuts send-outs to <strong>10%</strong> (drops to <strong>2%</strong> with High Complexity in-house manual differentials).</li>
                        <li><strong>Tier 3 · Top-Tier Hematology Analyzer (Moderate/High):</strong> Cuts send-outs to <strong>6%</strong> (drops to <strong>1%</strong> with High Complexity in-house manual differentials).</li>
                    </ul>
                </div>
                <div class="cap-form-actions">
                    <button class="quiz-back-btn" onclick="closeSendOutsModal()">Close</button>
                    <button class="compliance-action" onclick="closeSendOutsModal(); openClinicalServicesModal()">Open Clinical Services &amp; P&amp;L</button>
                </div>
            `;
        }

        /** --- SHOP / PLACEMENT --- */
        function openShop() { if (activeInstrument) return; if (isArrangeMode) toggleArrangeMode(); activeShopSegment = 'instruments'; renderShopSegment(); shopModal.style.display = 'flex'; }
        function closeShop() { shopModal.style.display = 'none'; }
        function openShopSegment(segment) {
            activeShopSegment = segment;
            renderShopSegment();
        }
        function renderShopSegment() {
            document.getElementById('shop-instruments-tab').classList.toggle('active', activeShopSegment === 'instruments');
            document.getElementById('shop-compliance-tab').classList.toggle('active', activeShopSegment === 'compliance');
            const deptBar = document.getElementById('shop-dept-bar');
            if (deptBar) deptBar.hidden = activeShopSegment !== 'instruments';
            if (activeShopSegment === 'compliance') {
                catalogContainer.classList.remove('catalog-structured');
                populateComplianceShop();
            } else {
                catalogContainer.classList.add('catalog-structured');
                populateShop();
            }
        }
        function selectShopDepartment(deptId) {
            activeShopDepartment = deptId || 'all';
            populateShop();
        }
        function selectShopDeptComplexity(deptId, tierId) {
            if (!deptId || !COMPLEXITY_TIERS.some(t => t.id === tierId)) return;
            activeShopDeptComplexity[deptId] = tierId;
            populateShop();
        }
        function getActiveShopDeptComplexity(deptId) {
            const current = activeShopDeptComplexity[deptId];
            return COMPLEXITY_TIERS.some(t => t.id === current) ? current : 'waived';
        }
        function renderShopDepartmentBar() {
            const deptBar = document.getElementById('shop-dept-bar');
            if (!deptBar) return;
            const totalCount = instrumentCatalog.length;
            const pills = [
                `<button type="button" class="shop-dept-pill ${activeShopDepartment === 'all' ? 'active' : ''}" onclick="selectShopDepartment('all')">All Core Lab <span class="shop-dept-count">${totalCount}</span></button>`,
                ...CORE_LAB_DEPARTMENTS.map(dept => {
                    const count = instrumentCatalog.filter(i => i.department === dept.id).length;
                    return `<button type="button" class="shop-dept-pill ${activeShopDepartment === dept.id ? 'active' : ''}" onclick="selectShopDepartment('${dept.id}')">${dept.icon} ${dept.label} <span class="shop-dept-count">${count}</span></button>`;
                })
            ].join('');
            const legend = COMPLEXITY_TIERS.map(t => `<span class="shop-legend-item"><span class="complexity-dot ${t.dotClass}"></span>${t.label}</span>`).join('');
            deptBar.innerHTML = `<div class="shop-dept-pills">${pills}</div><div class="shop-complexity-legend" aria-label="Complexity color legend">${legend}</div>`;
        }
        function populateComplianceShop() {
            catalogContainer.innerHTML = '';
            const nonWaived = ownedInstruments.filter(inst => !isWaivedInstrument(inst));
            if (!ownedInstruments.length) {
                catalogContainer.innerHTML = '<p class="devtools-note">Purchase an instrument first to add its instrument-specific QC and PT services to the catalogue.</p>';
                return;
            }
            if (!nonWaived.length) {
                catalogContainer.innerHTML = '<p class="devtools-note">CLIA-waived instruments do not require external PT or daily moderate-complexity QC enrollment. Upgrade to a non-waived instrument (such as a Mid-Range or Top-Tier Hematology Analyzer) to enroll in QC &amp; PT services.</p>';
                return;
            }
            nonWaived.forEach(inst => {
                const compMeta = getInstrumentComplexityMeta(inst);
                const qcCard = document.createElement('div'); qcCard.className = `catalog-item ${compMeta.className}`;
                if (inst.qcEnrolled) {
                    qcCard.innerHTML = `<div><div class="item-name"><span class="instrument-name-with-tier"><span class="complexity-dot ${compMeta.dotClass}"></span>QC for ${inst.name}</span></div><div class="item-price">Performing</div><p class="devtools-note">Quality control is active for this instrument.</p></div><button class="buy-btn" disabled>Performing</button>`;
                } else {
                    qcCard.innerHTML = `<div><div class="item-name"><span class="instrument-name-with-tier"><span class="complexity-dot ${compMeta.dotClass}"></span>QC for ${inst.name}</span></div><div class="item-price">$1,500 annual service</div><p class="devtools-note">Start scheduled quality-control monitoring for this instrument.</p></div><button class="buy-btn" ${currentBudget < 1500 ? 'disabled' : ''} onclick="purchaseQcService('${inst.id}')">${currentBudget >= 1500 ? 'Purchase' : 'Insufficient Funds'}</button>`;
                }
                catalogContainer.appendChild(qcCard);

                const card = document.createElement('div'); card.className = `catalog-item ${compMeta.className}`;
                if (inst.ptEnrolled) {
                    card.innerHTML = `<div><div class="item-name"><span class="instrument-name-with-tier"><span class="complexity-dot ${compMeta.dotClass}"></span>PT for ${inst.name}</span></div><div class="item-price">Enrolled</div><p class="devtools-note">This instrument is enrolled in its proficiency testing program.</p></div><button class="buy-btn" disabled>Enrolled</button>`;
                } else {
                    card.innerHTML = `<div><div class="item-name"><span class="instrument-name-with-tier"><span class="complexity-dot ${compMeta.dotClass}"></span>PT for ${inst.name}</span></div><div class="item-price">$2,500 annual enrollment</div><p class="devtools-note">Enroll this instrument in an external proficiency testing program.</p></div><button class="buy-btn" ${currentBudget < 2500 ? 'disabled' : ''} onclick="purchasePtEnrollment('${inst.id}')">${currentBudget >= 2500 ? 'Purchase' : 'Insufficient Funds'}</button>`;
                }
                catalogContainer.appendChild(card);
            });
        }
        function getReagentRentalStatus(inst) {
            if (!inst || !inst.supportsReagentRental) return { supported: false, unlocked: false, label: '', reason: '' };
            const complexityOk = isComplexitySufficient(inst.requiredComplexity);
            if (!complexityOk) {
                return { supported: true, unlocked: false, label: 'Moderate/High CLIA Required', reason: 'Upgrade your CLIA certificate to Moderate or High Complexity first.' };
            }
            const minDays = inst.reagentRentalMinActiveDays || 60;
            if (inst.reagentRentalReqType === 'waived') {
                const progress = Math.min(minDays, activeWaivedTestingDays);
                const unlocked = activeWaivedTestingDays >= minDays || activeNonWaivedTestingDays > 0;
                return {
                    supported: true,
                    unlocked,
                    label: unlocked ? 'Reagent Rental · $0 Upfront' : `Rental: ${progress}/${minDays} Active Waived Days`,
                    reason: `Mid-Range Reagent Rental requires at least ${minDays} days of active waived patient testing (currently ${activeWaivedTestingDays}/${minDays} days).`
                };
            }
            const progress = Math.min(minDays, activeNonWaivedTestingDays);
            const unlocked = activeNonWaivedTestingDays >= minDays;
            return {
                supported: true,
                unlocked,
                label: unlocked ? 'Reagent Rental · $0 Upfront' : `Rental: ${progress}/${minDays} Non-Waived Days`,
                reason: `Top-Tier Reagent Rental requires ${minDays} days of active non-waived testing (currently ${activeNonWaivedTestingDays}/${minDays} days).`
            };
        }
        function buildCatalogInstrumentCard(inst, index) {
            const hasCert = Boolean(complianceState.certificate);
            const complexityOk = inst.waived ? true : isComplexitySufficient(inst.requiredComplexity);
            const canAfford = currentBudget >= inst.price && complexityOk;
            const rentalStatus = getReagentRentalStatus(inst);
            const ownedCount = ownedInstruments.filter(o => o.catalogId === inst.id).length;
            const compMeta = getInstrumentComplexityMeta(inst);
            const card = document.createElement('div');
            card.className = `catalog-item analyzer-tier-card ${compMeta.className}`;
            const nonWaivedCaps = Object.values(inst.staffThroughput || {}).filter(Number.isFinite);
            const minCap = nonWaivedCaps.length ? Math.min(...nonWaivedCaps) : inst.machineCapacity;
            const maxCap = nonWaivedCaps.length ? Math.max(...nonWaivedCaps) : inst.machineCapacity;
            const capRangeText = minCap === maxCap ? `${maxCap}/day` : `${minCap}–${maxCap}/day`;
            const staffRange = inst.waived
                ? `MLA+ · Cap ${inst.dailyDemandCap ?? inst.machineCapacity}/day · ${Math.round((inst.shiftLoad ?? 0.5) * 100)}% shift`
                : `MLT / MLS · ${capRangeText} · ${Math.round((inst.shiftLoad ?? 0.75) * 100)}% shift`;
            let tipHtml = '';
            if (inst.waived && inst.dailyDemandCap && ownedCount > 0) {
                tipHtml = `<p class="catalog-tip">Clinic demand is capped at ${inst.dailyDemandCap}/day lab-wide — extra ${inst.floorLabel || inst.name} benches will not multiply daily demand.</p>`;
            } else if (inst.waived && inst.id !== 'benchtop_poc_analyzer') {
                tipHtml = '<p class="catalog-tip">Snap next to your other waived benches on the lab floor to share 1 MLA’s shift (up to 100% load)!</p>';
            } else if (inst.id === 'automated_esr_analyzer') {
                tipHtml = '<p class="catalog-tip">Only 20% shift load — snap next to a Mid-Range (80%) or Top-Tier (75%) Hematology Analyzer to share 1 MLT/MLS!</p>';
            } else if (!hasCert && inst.waived) {
                tipHtml = '<p class="catalog-tip">Tip: File CMS-116 for a Certificate of Waiver ($248) in Compliance to start billing waived tests.</p>';
            }
            const rentalHtml = rentalStatus.supported
                ? `<button class="buy-btn rental-buy-btn" ${!rentalStatus.unlocked ? 'disabled' : ''} onclick="rentInstrument(${index})" title="${escapeStatChatHtml(rentalStatus.reason)}">${rentalStatus.label}</button>`
                : '';
            const tierBadgeClass = compMeta.id === 'waived' ? 'tier-waived' : compMeta.id === 'moderate' ? 'tier-mid' : 'tier-top';
            card.innerHTML = `
                <div>
                    <span class="analyzer-tier-tag ${tierBadgeClass}">${compMeta.label} · ${inst.tierLabel.split('·').pop().trim()}</span>
                    <div style="display:flex; gap:12px; align-items:center; margin-top:8px;">
                        <div style="width:58px; height:58px; flex:0 0 58px; display:flex; align-items:center; justify-content:center; border-radius:6px; overflow:hidden; background:rgba(15,23,42,0.8); border:1px solid var(--border-color);">
                            ${inst.icon || inst.abv}
                        </div>
                        <div style="flex:1;">
                            <div class="item-name">${inst.name}</div>
                            <div class="item-price" style="margin-bottom:4px;">$${inst.price.toLocaleString()}${inst.supportsReagentRental ? ' <span class="rental-alt-label">or $0 Rental</span>' : ''}</div>
                            <div class="catalog-specs">${staffRange} · ${Math.round(inst.abnormalSendOutRate * 100)}% send-outs</div>
                        </div>
                    </div>
                    <p class="catalog-desc">${inst.summary}</p>
                    <div class="catalog-staffing-spec"><strong>Staffing &amp; Throughput:</strong> ${formatCatalogStaffingSummary(inst)}</div>
                    ${tipHtml}
                </div>
                <div class="catalog-card-actions">
                    <button class="buy-btn" ${!canAfford ? 'disabled' : ''} onclick="buyInstrument(${index})">${!complexityOk ? 'Upgrade to Moderate/High CLIA' : canAfford ? `Purchase · $${inst.price.toLocaleString()}` : 'Insufficient Funds'}</button>
                    ${rentalHtml}
                </div>`;
            return card;
        }
        function populateShop() {
            renderShopDepartmentBar();
            catalogContainer.innerHTML = '';
            const departmentsToShow = activeShopDepartment === 'all'
                ? CORE_LAB_DEPARTMENTS
                : CORE_LAB_DEPARTMENTS.filter(d => d.id === activeShopDepartment);

            departmentsToShow.forEach(dept => {
                const deptItems = instrumentCatalog
                    .map((inst, index) => ({ inst, index }))
                    .filter(entry => entry.inst.department === dept.id);
                const selectedTierId = getActiveShopDeptComplexity(dept.id);
                const activeTier = COMPLEXITY_TIERS.find(t => t.id === selectedTierId) || COMPLEXITY_TIERS[0];
                const activeTierItems = deptItems.filter(entry => getInstrumentComplexityMeta(entry.inst).id === activeTier.id);

                const section = document.createElement('section');
                section.className = 'shop-dept-section';

                const folderTabsHtml = COMPLEXITY_TIERS.map(tier => {
                    const count = deptItems.filter(entry => getInstrumentComplexityMeta(entry.inst).id === tier.id).length;
                    const isActive = tier.id === activeTier.id;
                    return `<button type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}" class="shop-folder-tab ${tier.className}${isActive ? ' active' : ''}" onclick="selectShopDeptComplexity('${dept.id}', '${tier.id}')"><span class="complexity-dot ${tier.dotClass}"></span><span>${tier.label}</span><span class="shop-folder-count">${count}</span></button>`;
                }).join('');

                section.innerHTML = `
                    <header class="shop-dept-header">
                        <div class="shop-dept-title-wrap">
                            <span aria-hidden="true">${dept.icon}</span>
                            <div>
                                <h3>${dept.label}</h3>
                                <span class="shop-dept-sub">${dept.desc}</span>
                            </div>
                        </div>
                        <span class="shop-dept-count">${deptItems.length} instrument${deptItems.length === 1 ? '' : 's'}</span>
                    </header>
                    <div class="shop-folder-tabs" role="tablist" aria-label="${dept.label} complexity levels">${folderTabsHtml}</div>`;

                const folderPane = document.createElement('div');
                folderPane.className = `shop-folder-pane ${activeTier.className}`;
                folderPane.setAttribute('role', 'tabpanel');

                if (activeTierItems.length) {
                    const cardsWrap = document.createElement('div');
                    cardsWrap.className = 'shop-complexity-cards';
                    activeTierItems.forEach(({ inst, index }) => {
                        cardsWrap.appendChild(buildCatalogInstrumentCard(inst, index));
                    });
                    folderPane.appendChild(cardsWrap);
                } else {
                    const emptyTier = document.createElement('div');
                    emptyTier.className = 'shop-empty-tier';
                    emptyTier.textContent = `No ${activeTier.label.toLowerCase()} ${dept.label.toLowerCase()} instruments available yet.`;
                    folderPane.appendChild(emptyTier);
                }

                section.appendChild(folderPane);
                catalogContainer.appendChild(section);
            });
        }
        function purchasePtEnrollment(instId) {
            const inst = ownedInstruments.find(item => item.id === instId);
            if (!inst || inst.ptEnrolled || currentBudget < 2500) return;
            currentBudget -= 2500;
            inst.ptEnrolled = true;
            inst.ptEnrollmentDay = currentDay;
            complianceState.ptEnrollment = ownedInstruments.filter(i => !isWaivedInstrument(i)).every(item => item.ptEnrolled);
            recordTurnEvent({ category: 'event', severity: 'info', title: `PT Enrolled: ${inst.name}`, detail: `${inst.name} was enrolled in annual external proficiency testing ($2,500).` });
            updateUI(); renderShopSegment(); renderComplianceModal();
        }
        function purchaseQcService(instId) {
            const inst = ownedInstruments.find(item => item.id === instId);
            if (!inst || inst.qcEnrolled || currentBudget < 1500) return;
            currentBudget -= 1500;
            inst.qcEnrolled = true;
            inst.qcEnrollmentDay = currentDay;
            recordTurnEvent({ category: 'event', severity: 'info', title: `QC Activated: ${inst.name}`, detail: `Daily quality-control monitoring started for ${inst.name} ($1,500).` });
            updateUI();
            renderShopSegment();
            if (rosterModal.style.display === 'flex') populateRoster();
            if (activeInstrumentDetailId === inst.id && document.getElementById('instrument-detail-modal').style.display === 'flex') openInstrumentDetail(inst.id);
            scheduleGameSave();
        }
        function buyInstrument(index) {
            const inst = instrumentCatalog[index];
            if (!inst) return;
            if (!inst.waived && !isComplexitySufficient(inst.requiredComplexity)) {
                alert('Upgrade your CLIA certificate to Moderate or High Complexity in Laboratory Compliance before acquiring this analyzer.');
                return;
            }
            if (currentBudget >= inst.price) {
                pendingAcquisitionType = 'purchase';
                currentBudget -= inst.price;
                updateUI(); closeShop(); startPlacementMode(inst, null);
            }
        }
        function rentInstrument(index) {
            const inst = instrumentCatalog[index];
            if (!inst || !inst.supportsReagentRental) return;
            const rentalStatus = getReagentRentalStatus(inst);
            if (!rentalStatus.unlocked) {
                alert(rentalStatus.reason);
                return;
            }
            if (!window.confirm(`Enter a $0-upfront Reagent Rental agreement for ${inst.name}? Reagent cost is $${inst.reagentRentalCostPerTest.toFixed(2)}/${inst.testLabel || 'CBC'} plus $${inst.reagentRentalDailyFee}/day (includes service contract).`)) return;
            pendingAcquisitionType = 'reagent_rental';
            closeShop();
            startPlacementMode(inst, null);
        }
        let activeSnapPreview = null;
        function startPlacementMode(catalogData, existingId) {
            activeInstrument = catalogData; movingInstrumentId = existingId; activeSnapPreview = null; labFloor.style.cursor = 'crosshair';
            const compMeta = getInstrumentComplexityMeta(catalogData);
            ghostElement = document.createElement('div'); ghostElement.className = `instrument-sprite ghost ${compMeta.className}`; ghostElement.style.backgroundColor = catalogData.color; ghostElement.style.width = catalogData.w + 'px'; ghostElement.style.height = catalogData.h + 'px';
            ghostElement.innerHTML = `${catalogData.icon ? catalogData.icon : catalogData.abv}<span class="instrument-floor-label">${catalogData.floorLabel || catalogData.abv}</span>`;
            document.body.appendChild(ghostElement); document.addEventListener('mousemove', moveGhost); setTimeout(() => { labFloor.addEventListener('click', finalizePlacement, { once: true }); }, 10);
        }
        function moveGhost(e) {
            if (!ghostElement || !activeInstrument) return;
            const rect = labFloor.getBoundingClientRect();
            const rawX = e.clientX - rect.left;
            const rawY = e.clientY - rect.top;
            const snap = computeSnapCandidate(rawX, rawY, activeInstrument, movingInstrumentId);
            activeSnapPreview = snap;
            if (snap) {
                ghostElement.style.left = `${rect.left + snap.snapX}px`;
                ghostElement.style.top = `${rect.top + snap.snapY}px`;
                ghostElement.classList.add('snap-locked');
            } else {
                const clamped = clampToLabFloor(rawX, rawY, activeInstrument.w, activeInstrument.h);
                ghostElement.style.left = `${rect.left + clamped.x}px`;
                ghostElement.style.top = `${rect.top + clamped.y}px`;
                ghostElement.classList.remove('snap-locked');
            }
            renderWorkcellClusterPipesAndDocks(getWorkcellClusters(), snap);
        }
        function finalizePlacement(e) {
            if (!activeInstrument) return;
            const rect = labFloor.getBoundingClientRect();
            const rawX = e.clientX - rect.left;
            const rawY = e.clientY - rect.top;
            const snap = computeSnapCandidate(rawX, rawY, activeInstrument, movingInstrumentId);
            const freePos = clampToLabFloor(rawX, rawY, activeInstrument.w, activeInstrument.h);
            const x = snap ? snap.snapX : freePos.x;
            const y = snap ? snap.snapY : freePos.y;

            if (movingInstrumentId) {
                const instData = ownedInstruments.find(inst => inst.id === movingInstrumentId);
                if (instData) {
                    instData.position = { x, y };
                    if (!snap) {
                        // Detaching from a cluster frees standalone machine if another machine still uses that worker
                        const sharedElsewhere = ownedInstruments.some(o => o.id !== instData.id && o.staffAssignmentId && o.staffAssignmentId === instData.staffAssignmentId);
                        if (sharedElsewhere) {
                            instData.staffAssignmentId = null;
                            instData.status = 'Offline';
                        }
                    }
                }
            } else {
                const uniqueId = 'inst_' + instrumentIdCounter++;
                const isWaived = Boolean(activeInstrument.waived);
                const acqType = pendingAcquisitionType || 'purchase';
                const newInstrument = { id: uniqueId, catalogId: activeInstrument.id, name: activeInstrument.name, acquisitionType: acqType, installedDay: currentDay, position: { x, y }, status: 'Offline', qc: isWaived ? 'Waived' : 'Not Verified', qcEnrolled: false, activeQcIssue: null, pt: isWaived ? 'Waived' : 'Not Verified', ptEnrolled: false, verification: isWaived ? 'Waived' : 'Not Verified', verificationDate: null, ptDueDay: null, ptHistory: [], ptCurrent: null, staffAssignmentId: null, sopSigned: false, sopSignedDay: null, maintenanceLog: [], nextMaintenanceDay: currentDay + 30, lisMapping: { signed: false, signedDay: null, attemptCount: 0, itFixed: false, rows: [], errors: [], reportFormat: 'Medical Director Approved' }, studies: Object.fromEntries(requiredVerificationStudies.map(key => [key, 'Not Started'])) };
                pendingAcquisitionType = 'purchase';
                ownedInstruments.push(newInstrument);
                renumberOwnedInstruments();
                recordTurnEvent({
                    category: 'event',
                    severity: 'info',
                    title: `${acqType === 'reagent_rental' ? 'Instrument Acquired (Reagent Rental)' : 'Instrument Purchased'}: ${newInstrument.name}`,
                    detail: snap
                        ? `Snapped ${newInstrument.name} into a shared workcell cluster next to ${snap.targetInst.name}.`
                        : (acqType === 'reagent_rental'
                            ? `Placed ${newInstrument.name} on the lab floor under a $0-upfront reagent rental agreement.`
                            : `Purchased and placed ${newInstrument.name} on the lab floor ($${activeInstrument.price.toLocaleString()}).`)
                });
            }
            document.removeEventListener('mousemove', moveGhost);
            if (ghostElement) { ghostElement.remove(); ghostElement = null; }
            activeInstrument = null; movingInstrumentId = null; activeSnapPreview = null;
            labFloor.style.cursor = 'default';
            if (isArrangeMode) toggleArrangeMode();
            renderOwnedInstrumentSprites();
            ensureInitialStatChatMessage();
            updateUI();
        }
        function toggleArrangeMode() {
            if (activeInstrument) return; isArrangeMode = !isArrangeMode;
            if (isArrangeMode) { arrangeBtn.classList.add('active'); arrangeBtn.textContent = "Cancel Arrange"; labFloor.classList.add('arrange-active'); } 
            else { arrangeBtn.classList.remove('active'); arrangeBtn.textContent = "Arrange Instruments"; labFloor.classList.remove('arrange-active'); }
        }
        function handleInstrumentClick(e, domId) {
            if (activeInstrument) return;
            e.stopPropagation();
            if (!isArrangeMode) {
                openInstrumentDetail(domId);
                return;
            }
            const instData = ownedInstruments.find(i => i.id === domId); const catalogData = getCatalogItem(instData.catalogId);
            document.getElementById(domId).style.display = 'none'; startPlacementMode(catalogData, domId);
            if (ghostElement) { ghostElement.style.left = e.clientX + 'px'; ghostElement.style.top = e.clientY + 'px'; }
        }

        function openComplianceModal() { if (activeInstrument) return; renderComplianceModal(); complianceModal.style.display = 'flex'; }
        function closeComplianceModal() { complianceModal.style.display = 'none'; }
        function openDisclaimerModal() {
            const modal = document.getElementById('disclaimer-modal');
            if (modal) modal.style.display = 'flex';
        }
        function closeDisclaimerModal() {
            const modal = document.getElementById('disclaimer-modal');
            if (modal) modal.style.display = 'none';
        }
        function generateCliaId() {
            return `${Math.floor(10 + Math.random() * 90)}D${Math.floor(100000 + Math.random() * 900000)}`;
        }
        function scheduleCapReinspectionDay() {
            const lastWindowDay = complianceState.capNextReinspectionDueDay;
            const daysLeftIncludingToday = Math.max(1, lastWindowDay - currentDay + 1);
            const leadDays = Math.floor(Math.random() * 14) + 1; // Up to 14 calendar days advance notice
            const minOffset = Math.min(leadDays + 1, Math.max(0, daysLeftIncludingToday - 1));
            complianceState.capReinspectionNoticeLeadDays = leadDays;
            complianceState.capReinspectionNoticeSentDay = null;
            complianceState.capReinspectionScheduledDay = currentDay + minOffset + Math.floor(Math.random() * Math.max(1, daysLeftIncludingToday - minOffset));
            complianceState.capReinspectionWindowDaysRemaining = Math.max(0, lastWindowDay - currentDay);
        }
        function beginCapReinspectionWindow() {
            complianceState.capInspectionStatus = 'reinspection-window';
            complianceState.capInspectionCycle = 'reaccreditation';
            scheduleCapReinspectionDay();
        }
        function maybeSendCapReaccreditationNotice() {
            if (complianceState.certificationPath !== 'cap' || complianceState.capInspectionStatus !== 'reinspection-window') return;
            const scheduledDay = complianceState.capReinspectionScheduledDay;
            if (!Number.isFinite(scheduledDay)) return;
            const leadDays = Number.isFinite(complianceState.capReinspectionNoticeLeadDays) ? complianceState.capReinspectionNoticeLeadDays : 14;
            const daysUntil = scheduledDay - currentDay;
            if (daysUntil > leadDays || daysUntil <= 0) return;
            if (Number.isFinite(complianceState.capReinspectionNoticeSentDay)) return;
            complianceState.capReinspectionNoticeSentDay = currentDay;
            recordTurnEvent({
                category: 'compliance',
                severity: 'warning',
                title: `CAP Reaccreditation Inspection Announced · Day ${scheduledDay}`,
                detail: `The CAP inspection team has given ${daysUntil} calendar day${daysUntil === 1 ? '' : 's'}' advance notice (up to 14 calendar days for routine reaccreditation). Your biennial CAP reaccreditation inspection is scheduled for Day ${scheduledDay}. (Complaint and follow-up inspections remain unannounced.)`
            });
        }
        function getCapReinspectionTimeline() {
            if (complianceState.certificationPath !== 'cap' || !Number.isFinite(complianceState.capNextReinspectionDueDay)) return null;
            const daysToWindow = Math.max(0, complianceState.capReinspectionWindowStartDay - currentDay);
            const daysToDue = Math.max(0, complianceState.capNextReinspectionDueDay - currentDay);
            if (complianceState.capInspectionStatus === 'reinspection-window' || (complianceState.capInspectionStatus === 'complete' && currentDay >= complianceState.capReinspectionWindowStartDay)) {
                const scheduledDay = complianceState.capReinspectionScheduledDay;
                const leadDays = Number.isFinite(complianceState.capReinspectionNoticeLeadDays) ? complianceState.capReinspectionNoticeLeadDays : 14;
                const daysToScheduled = Number.isFinite(scheduledDay) ? Math.max(0, scheduledDay - currentDay) : null;
                const isAnnounced = Number.isFinite(complianceState.capReinspectionNoticeSentDay) || (daysToScheduled !== null && daysToScheduled <= leadDays);
                if (isAnnounced && daysToScheduled !== null) {
                    return {
                        windowOpen: true,
                        announced: true,
                        scheduledDay,
                        daysToScheduled,
                        text: `CAP team announced your biennial reaccreditation inspection: in ${daysToScheduled} day${daysToScheduled === 1 ? '' : 's'} (Day ${scheduledDay}, up to 14 calendar days notice).`,
                        shortText: `In ${daysToScheduled}d (Day ${scheduledDay})`
                    };
                }
                return { windowOpen: true, announced: false, text: `Reaccreditation window open · ${complianceState.capReinspectionWindowDaysRemaining ?? daysToDue} days until due date (CAP announces up to 14 calendar days prior)`, shortText: `Window open · ${complianceState.capReinspectionWindowDaysRemaining ?? daysToDue}d left` };
            }
            if (complianceState.capInspectionStatus === 'results-ready' && complianceState.capInspectionCycle === 'reaccreditation') {
                return { windowOpen: false, resultsReady: true, text: 'CAP reaccreditation inspection has arrived · results ready to review', shortText: 'Reinspection results ready' };
            }
            if (complianceState.capInspectionStatus === 'poc' && complianceState.capInspectionCycle === 'reaccreditation') {
                return { windowOpen: false, text: `CAP reaccreditation Plan of Correction · ${complianceState.pocTimer ?? 0} days remaining`, shortText: `Reinspection POC · ${complianceState.pocTimer ?? 0} days` };
            }
            return { windowOpen: false, text: `Reaccreditation window opens in ${daysToWindow} days · inspection due in ${daysToDue} days`, shortText: `Window in ${daysToWindow} days` };
        }
        function scheduleCmsReinspectionDay() {
            const lastWindowDay = complianceState.cmsNextReinspectionDueDay;
            const daysLeftIncludingToday = Math.max(1, lastWindowDay - currentDay + 1);
            const minOffset = Math.min(15, Math.max(0, daysLeftIncludingToday - 1));
            complianceState.cmsReinspectionScheduledDay = currentDay + minOffset + Math.floor(Math.random() * Math.max(1, daysLeftIncludingToday - minOffset));
            complianceState.cmsReinspectionWindowDaysRemaining = Math.max(0, lastWindowDay - currentDay);
        }
        function beginCmsReinspectionWindow() {
            complianceState.cmsInspectionStatus = 'reinspection-window';
            complianceState.cmsInspectionCycle = 'recertification';
            complianceState.cmsAdvanceNoticeSentDay = null;
            scheduleCmsReinspectionDay();
        }
        function maybeSendCmsAdvanceNotice(cycle, scheduledDay) {
            if (!Number.isFinite(scheduledDay)) return;
            const daysUntil = scheduledDay - currentDay;
            if (daysUntil > 14 || daysUntil <= 0) return;
            if (complianceState.cmsAdvanceNoticeSentDay !== null) return;
            complianceState.cmsAdvanceNoticeSentDay = currentDay;
            const cycleLabel = cycle === 'recertification' ? 'biennial CMS recertification survey' : 'initial CMS State Agency survey';
            recordTurnEvent({
                category: 'compliance',
                severity: 'warning',
                title: `CMS State Agency Survey Notice · Day ${scheduledDay}`,
                detail: `Under 42 CFR §493.1777, your announced ${cycleLabel} is scheduled for Day ${scheduledDay} (${daysUntil} day${daysUntil === 1 ? '' : 's'} away). Confirm method verification, daily QC, PT enrollment, signed SOPs, LIS mapping, and 6-element staff competencies are audit-ready.`
            });
        }
        function getCmsReinspectionTimeline() {
            if (complianceState.certificationPath !== 'cms' || !Number.isFinite(complianceState.cmsNextReinspectionDueDay)) return null;
            const daysToWindow = Math.max(0, complianceState.cmsReinspectionWindowStartDay - currentDay);
            const daysToDue = Math.max(0, complianceState.cmsNextReinspectionDueDay - currentDay);
            if (complianceState.cmsInspectionStatus === 'reinspection-window' || (complianceState.cmsInspectionStatus === 'complete' && currentDay >= complianceState.cmsReinspectionWindowStartDay)) {
                const daysToScheduled = Number.isFinite(complianceState.cmsReinspectionScheduledDay) ? Math.max(0, complianceState.cmsReinspectionScheduledDay - currentDay) : null;
                if (daysToScheduled !== null && daysToScheduled <= 14) {
                    return { windowOpen: true, announced: true, text: `Announced biennial survey scheduled · Day ${complianceState.cmsReinspectionScheduledDay} (${daysToScheduled}d away)`, shortText: `Announced · Day ${complianceState.cmsReinspectionScheduledDay}` };
                }
                return { windowOpen: true, announced: false, text: `Biennial recertification window open · ${complianceState.cmsReinspectionWindowDaysRemaining ?? daysToDue} days until due date (announced ≤14d prior)`, shortText: `Window open · ${complianceState.cmsReinspectionWindowDaysRemaining ?? daysToDue}d left` };
            }
            if (complianceState.cmsInspectionStatus === 'results-ready' && complianceState.cmsInspectionCycle === 'recertification') {
                return { windowOpen: false, resultsReady: true, text: 'CMS biennial recertification survey has arrived · Form CMS-2567 results ready', shortText: 'CMS-2567 results ready' };
            }
            if (complianceState.cmsInspectionStatus === 'poc' && complianceState.cmsInspectionCycle === 'recertification') {
                return { windowOpen: false, text: `Form CMS-2567 recertification response · ${complianceState.pocTimer ?? 0} days remaining`, shortText: `CMS-2567 · ${complianceState.pocTimer ?? 0}d` };
            }
            return { windowOpen: false, text: `Biennial recertification window opens in ${daysToWindow} days · survey due in ${daysToDue} days`, shortText: `Biennial in ${daysToWindow}d` };
        }
        function getPpmTimeline() {
            if (!complianceState.certificate || complianceState.certificate.grade !== 'ppm') return null;
            const issuedDay = complianceState.certificate.issuedDay ?? 1;
            const expiresDay = complianceState.certificate.expiresDay ?? (issuedDay + 730);
            const daysUntilExpiry = Math.max(0, expiresDay - currentDay);
            const expired = currentDay >= expiresDay;
            const renewalWindowStartDay = expiresDay - 180;
            const renewalDueByDay = expiresDay - 30;
            const renewalWindowOpen = currentDay >= renewalWindowStartDay;
            const renewalUrgent = !expired && daysUntilExpiry <= 30;
            const nextVerificationDueDay = complianceState.ppmNextVerificationDueDay ?? (issuedDay + 180);
            const daysUntilVerification = nextVerificationDueDay - currentDay;
            const verificationDue = daysUntilVerification <= 30;
            const verificationOverdue = daysUntilVerification < 0;
            return {
                issuedDay,
                expiresDay,
                daysUntilExpiry,
                expired,
                renewalWindowStartDay,
                renewalDueByDay,
                renewalWindowOpen,
                renewalUrgent,
                nextVerificationDueDay,
                daysUntilVerification,
                verificationDue,
                verificationOverdue
            };
        }
        function renewPpmCertificate() {
            const timeline = getPpmTimeline();
            if (!timeline) return;
            if (!timeline.renewalWindowOpen && !timeline.expired) {
                alert(`CMS issues biennial PPM renewal coupons 6 months (180 days) before expiration — starting Day ${timeline.renewalWindowStartDay}.`);
                return;
            }
            if (currentBudget < gameConfig.ppmFee) {
                alert(`Insufficient funds. Biennial PPM certificate renewal costs $${gameConfig.ppmFee}.`);
                return;
            }
            currentBudget -= gameConfig.ppmFee;
            const baseDay = Math.max(currentDay, timeline.expiresDay);
            const newExpiresDay = baseDay + 730;
            complianceState.certificate.expiresDay = newExpiresDay;
            complianceState.testingDisabled = false;
            complianceState.ppmRenewalNoticeSentDay = null;
            complianceState.ppmFinalNoticeSentDay = null;
            complianceState.ppmRenewalCount = (complianceState.ppmRenewalCount || 0) + 1;
            recordTurnEvent({
                category: 'event',
                severity: 'info',
                title: 'CLIA Certificate for PPM Procedures Renewed',
                detail: `Biennial renewal ($${gameConfig.ppmFee}) processed under 42 CFR §493.47. Certificate is now valid through Day ${newExpiresDay} (renewal cycle #${complianceState.ppmRenewalCount + 1}).`
            });
            renderComplianceModal();
            updateUI();
        }
        function completePpmSemiAnnualVerification() {
            const timeline = getPpmTimeline();
            if (!timeline) return;
            complianceState.ppmLastVerificationDay = currentDay;
            complianceState.ppmNextVerificationDueDay = currentDay + 180;
            complianceState.ppmVerificationNoticeDay = null;
            recordTurnEvent({
                category: 'event',
                severity: 'info',
                title: 'Semi-Annual PPM Accuracy Verification Documented',
                detail: `Recorded twice-yearly alternative accuracy verification (42 CFR §493.1236(c)(1)). Next semi-annual check is due on Day ${complianceState.ppmNextVerificationDueDay}.`
            });
            renderComplianceModal();
            updateUI();
        }
        function updateCertificateFrame() {
            const floorCertificate = document.getElementById('floor-certificate-type');
            const floorCertificateSeal = document.getElementById('floor-certificate-seal');
            const floorCliaId = document.getElementById('floor-clia-id');
            const floorValidity = document.getElementById('floor-certificate-validity');
            const floorInspection = document.getElementById('floor-inspection-window');
            const floorInspectionLabel = document.getElementById('floor-inspection-label');
            const floorCapNumberRow = document.getElementById('floor-cap-number-row');
            const floorCapNumber = document.getElementById('floor-cap-number');
            const hasCertificate = Boolean(complianceState.certificate);
            if (floorCertificateSeal) {
                const certificateLabel = !hasCertificate ? 'NONE' : complianceState.certificate.grade === 'waiver' ? 'COW' : complianceState.certificate.grade === 'ppm' ? 'PPM' : complianceState.certificate.grade === 'registration' ? 'REG' : complianceState.certificate.title.includes('Accreditation') ? 'CAP' : 'CMS';
                const certificateText = floorCertificateSeal.querySelector('.floor-certificate-label');
                if (certificateText) certificateText.textContent = certificateLabel;
                else floorCertificateSeal.textContent = certificateLabel;
                floorCertificateSeal.classList.toggle('cap-seal', hasCertificate && complianceState.certificate.title.includes('Accreditation'));
                floorCertificateSeal.classList.toggle('cms-seal', hasCertificate && complianceState.certificate.grade === 'gold' && !complianceState.certificate.title.includes('Accreditation'));
                floorCertificateSeal.classList.toggle('ppm-seal', hasCertificate && complianceState.certificate.grade === 'ppm');
            }
            if (floorCertificate) {
                const capOutcome = complianceState.capLastInspectionCycle === 'reaccreditation' ? ' · Renewed' : complianceState.capLastInspectionCycle === 'initial' ? ' · Awarded' : '';
                const cmsOutcome = complianceState.cmsLastInspectionCycle === 'recertification' ? ' · Renewed' : complianceState.cmsLastInspectionCycle === 'initial' ? ' · Awarded' : '';
                const outcomeSuffix = hasCertificate && complianceState.certificate.grade === 'gold'
                    ? (complianceState.agency === 'CAP' ? capOutcome : cmsOutcome)
                    : '';
                floorCertificate.textContent = hasCertificate ? `${complianceState.certificate.title}${outcomeSuffix}` : '';
            }
            if (floorCliaId) floorCliaId.textContent = hasCertificate ? (complianceState.cliaId || '') : '';
            if (floorValidity) {
                const daysValid = hasCertificate && Number.isFinite(complianceState.certificate.expiresDay)
                    ? Math.max(0, complianceState.certificate.expiresDay - currentDay)
                    : null;
                floorValidity.textContent = daysValid === null ? '' : daysValid > 0 ? `${daysValid} days` : 'Expired';
            }
            if (floorInspection) {
                const capApplicationPending = hasCertificate && complianceState.certificationPath === 'cap' && complianceState.certificate.grade === 'registration' && !Number.isFinite(complianceState.capApplicationSubmittedDay);
                const cmsProfilePending = hasCertificate && complianceState.certificationPath === 'cms' && complianceState.certificate.grade === 'registration' && !Number.isFinite(complianceState.cmsApplicationSubmittedDay);
                const cmsInitialAnnounced = hasCertificate && complianceState.certificationPath === 'cms' && complianceState.cmsInspectionStatus === 'window-open' && Number.isFinite(complianceState.cmsInspectionScheduledDay) && (complianceState.cmsInspectionScheduledDay - currentDay) <= 14;
                const ppmTimeline = getPpmTimeline();
                if (floorInspectionLabel) {
                    floorInspectionLabel.textContent = capApplicationPending
                        ? 'Time to apply to CAP'
                        : cmsProfilePending
                            ? 'CMS survey profile'
                            : ppmTimeline
                                ? 'Survey / Renewal'
                                : complianceState.capInspectionCycle === 'initial' && complianceState.capInspectionStatus === 'window-open'
                                    ? 'CAP initial inspection'
                                    : cmsInitialAnnounced
                                        ? 'CMS survey notice'
                                        : complianceState.certificationPath === 'cms' && complianceState.cmsInspectionStatus === 'window-open'
                                            ? 'CMS survey window'
                                            : 'Inspection window';
                }
                if (!hasCertificate) floorInspection.textContent = '';
                else if (complianceState.certificate.grade === 'waiver') floorInspection.textContent = 'Waived (No routine survey)';
                else if (ppmTimeline) {
                    if (ppmTimeline.expired) floorInspection.textContent = 'Expired · Renew PPM';
                    else if (ppmTimeline.renewalWindowOpen) floorInspection.textContent = `Renewal open · ${ppmTimeline.daysUntilExpiry}d left`;
                    else if (ppmTimeline.verificationOverdue || ppmTimeline.daysUntilVerification <= 0) floorInspection.textContent = 'Semi-annual check due';
                    else floorInspection.textContent = 'No routine survey (2-yr)';
                }
                else if (capApplicationPending) {
                    const daysToApply = Math.max(0, (complianceState.capApplicationDeadlineDay ?? (currentDay + 330)) - currentDay);
                    floorInspection.textContent = daysToApply === 0
                        ? 'CAP deadline expired'
                        : daysToApply === 330
                            ? '11 months (330 days)'
                            : `${daysToApply} day${daysToApply === 1 ? '' : 's'} left`;
                }
                else if (cmsProfilePending) {
                    floorInspection.textContent = 'Submit Form CMS-116 profile';
                }
                else if (complianceState.capInspectionCycle === 'initial' && complianceState.capInspectionStatus === 'window-open' && Number.isFinite(complianceState.capInspectionScheduledDay)) {
                    const daysToInspection = Math.max(0, complianceState.capInspectionScheduledDay - currentDay);
                    floorInspection.textContent = `In ${daysToInspection}d (Day ${complianceState.capInspectionScheduledDay})`;
                }
                else if (complianceState.certificationPath === 'cms' && complianceState.cmsInspectionStatus === 'window-open' && Number.isFinite(complianceState.cmsInspectionScheduledDay)) {
                    const daysToSurvey = Math.max(0, complianceState.cmsInspectionScheduledDay - currentDay);
                    floorInspection.textContent = daysToSurvey <= 14
                        ? `Announced · In ${daysToSurvey}d (Day ${complianceState.cmsInspectionScheduledDay})`
                        : `Window open (announced ≤14d prior)`;
                }
                else if (complianceState.capInspectionWindowDaysRemaining !== null) floorInspection.textContent = `NOW · ${complianceState.capInspectionWindowDaysRemaining} days left`;
                else if (complianceState.agency === 'CAP' && getCapReinspectionTimeline()) floorInspection.textContent = getCapReinspectionTimeline().shortText;
                else if (complianceState.certificationPath === 'cms' && complianceState.cmsInspectionStatus === 'results-ready') floorInspection.textContent = 'CMS-2567 results ready';
                else if (complianceState.certificationPath === 'cms' && complianceState.cmsInspectionStatus === 'withheld') floorInspection.textContent = 'Compliance withheld';
                else if (complianceState.certificationPath === 'cms' && complianceState.cmsInspectionStatus === 'poc') floorInspection.textContent = `CMS-2567 PoC · ${complianceState.pocTimer ?? 0}d`;
                else if (complianceState.certificationPath === 'cms' && getCmsReinspectionTimeline()) floorInspection.textContent = getCmsReinspectionTimeline().shortText;
                else if (complianceState.capInspectionStatus === 'results-ready') floorInspection.textContent = 'CAP inspection results ready';
                else if (complianceState.capInspectionStatus === 'withheld') floorInspection.textContent = 'Accreditation withheld';
                else if (complianceState.capInspectionStatus === 'complete') floorInspection.textContent = 'CAP inspection complete';
                else if (complianceState.capInspectionStatus === 'poc') floorInspection.textContent = `Plan of Correction · ${complianceState.pocTimer ?? 0} days`;
                else if (complianceState.certificate.grade === 'gold') floorInspection.textContent = 'Inspection complete';
                else floorInspection.textContent = complianceState.inspectionTimer > 0 ? `In ${complianceState.inspectionTimer} days` : 'Due now';
            }
            if (floorCapNumberRow && floorCapNumber) {
                const hasCapNumber = Boolean(complianceState.capNumber);
                floorCapNumberRow.hidden = !hasCapNumber;
                floorCapNumber.textContent = hasCapNumber ? complianceState.capNumber : '';
                document.querySelector('.floor-compliance-card')?.classList.toggle('has-cap-number', hasCapNumber);
            }
        }
        function allInstrumentsVerified() {
            return ownedInstruments.length > 0 && ownedInstruments.every(inst => requiredVerificationStudies.every(key => inst.studies?.[key] === 'Pass') && isInstrumentVerified(inst));
        }
        function toggleComplianceRequirement(key) {
            complianceState[key] = !complianceState[key];
            renderComplianceModal(); updateUI();
        }
        function onRegistrationComplexityChange() {
            const complexity = document.querySelector('input[name="lab-complexity"]:checked')?.value;
            const pathSection = document.getElementById('registration-pathway-section');
            const submitBtn = document.getElementById('registration-submit-btn');
            const noSurveyPathway = complexity === 'waived' || complexity === 'ppm';
            if (pathSection) pathSection.hidden = noSurveyPathway;
            if (submitBtn) {
                submitBtn.textContent = complexity === 'waived'
                    ? `Submit CMS-116 (Certificate of Waiver) · $${gameConfig.waiverFee}`
                    : complexity === 'ppm'
                        ? `Submit CMS-116 (Certificate for PPM) · $${gameConfig.ppmFee}`
                        : `Submit CMS-116 (Registration) · $${gameConfig.registrationFee.toLocaleString()}`;
            }
        }
        function submitRegistration() {
            const complexity = document.querySelector('input[name="lab-complexity"]:checked')?.value;
            const certificationPath = document.querySelector('input[name="certificate-path"]:checked')?.value;
            if (!complexity) { alert('Select a laboratory complexity before submitting Form CMS-116.'); return; }
            if (complexity === 'waived') {
                if (currentBudget < gameConfig.waiverFee) { alert(`The $${gameConfig.waiverFee} Certificate of Waiver fee cannot be paid.`); return; }
                currentBudget -= gameConfig.waiverFee;
                complianceState.complexity = 'waived';
                complianceState.certificationPath = 'waiver';
                complianceState.agency = 'CMS';
                complianceState.cliaId ||= generateCliaId();
                complianceState.inspectionTimer = 730;
                complianceState.testingDisabled = false;
                complianceState.certificate = { title: 'Certificate of Waiver', grade: 'waiver', issuedDay: currentDay, expiresDay: currentDay + 730 };
                recordTurnEvent({ category: 'event', severity: 'info', title: 'CLIA Certificate of Waiver Issued', detail: `Form CMS-116 approved ($${gameConfig.waiverFee}). CLIA ID ${complianceState.cliaId} is now active for CLIA-waived testing.` });
                closeComplianceModal(); updateUI();
                return;
            }
            if (complexity === 'ppm') {
                if (currentBudget < gameConfig.ppmFee) { alert(`The $${gameConfig.ppmFee} Certificate for PPM Procedures fee cannot be paid.`); return; }
                currentBudget -= gameConfig.ppmFee;
                complianceState.complexity = 'ppm';
                complianceState.certificationPath = 'ppm';
                complianceState.agency = 'CMS';
                complianceState.cliaId ||= generateCliaId();
                complianceState.inspectionTimer = 730;
                complianceState.testingDisabled = false;
                complianceState.ppmRenewalNoticeSentDay = null;
                complianceState.ppmFinalNoticeSentDay = null;
                complianceState.ppmLastVerificationDay = currentDay;
                complianceState.ppmNextVerificationDueDay = currentDay + 180;
                complianceState.ppmVerificationNoticeDay = null;
                complianceState.ppmRenewalCount = 0;
                complianceState.certificate = { title: 'Certificate for PPM Procedures', grade: 'ppm', issuedDay: currentDay, expiresDay: currentDay + 730 };
                recordTurnEvent({
                    category: 'event',
                    severity: 'info',
                    title: 'CLIA Certificate for PPM Procedures Issued',
                    detail: `Form CMS-116 approved ($${gameConfig.ppmFee}). CLIA ID ${complianceState.cliaId} is valid 2 years (no routine survey; semi-annual accuracy check every 180d; renewal window opens 180d before expiration). Covers waived tests plus 9 provider-only microscopic exams — upgrade to Moderate/High Registration to run automated non-waived lab analyzers.`
                });
                closeComplianceModal(); updateUI();
                return;
            }
            if (!certificationPath) { alert('Select a certificate pathway (CMS or CAP) before submitting.'); return; }
            if (currentBudget < gameConfig.registrationFee) { alert(`The $${gameConfig.registrationFee.toLocaleString()} registration fee cannot be paid.`); return; }
            currentBudget -= gameConfig.registrationFee;
            complianceState.complexity = complexity; complianceState.certificationPath = certificationPath; complianceState.agency = 'CMS';
            complianceState.cliaId ||= generateCliaId();
            complianceState.inspectionTimer = 90;
            complianceState.testingDisabled = false;
            complianceState.capApplicationDeadlineDay = certificationPath === 'cap' ? currentDay + 330 : null;
            complianceState.capApplicationSubmittedDay = null;
            complianceState.capNumber = null;
            complianceState.capInspectionWindowDaysRemaining = null;
            complianceState.capInspectionScheduledDay = null;
            complianceState.capInspectionStatus = null;
            complianceState.capInspectionCycle = null;
            complianceState.capLastInspectionCycle = null;
            complianceState.capAccreditationDay = null;
            complianceState.capNextReinspectionDueDay = null;
            complianceState.capReinspectionWindowStartDay = null;
            complianceState.capReinspectionScheduledDay = null;
            complianceState.capReinspectionWindowDaysRemaining = null;
            complianceState.cmsApplication = null;
            complianceState.cmsApplicationSubmittedDay = null;
            complianceState.cmsSurveyWindowDaysRemaining = null;
            complianceState.cmsInspectionScheduledDay = null;
            complianceState.cmsAdvanceNoticeSentDay = null;
            complianceState.cmsInspectionStatus = null;
            complianceState.cmsInspectionCycle = null;
            complianceState.cmsLastInspectionCycle = null;
            complianceState.cmsCertificationDay = null;
            complianceState.cmsNextReinspectionDueDay = null;
            complianceState.cmsReinspectionWindowStartDay = null;
            complianceState.cmsReinspectionScheduledDay = null;
            complianceState.cmsReinspectionWindowDaysRemaining = null;
            complianceState.ppmRenewalNoticeSentDay = null;
            complianceState.ppmFinalNoticeSentDay = null;
            complianceState.ppmNextVerificationDueDay = null;
            complianceState.ppmLastVerificationDay = null;
            complianceState.ppmVerificationNoticeDay = null;
            complianceState.ppmRenewalCount = 0;
            complianceState.certificate = { title: 'Certificate of Registration', grade: 'registration', issuedDay: currentDay, expiresDay: currentDay + 730 };
            recordTurnEvent({ category: 'event', severity: 'info', title: `CLIA Registration Issued (${complexity} complexity)`, detail: `Form CMS-116 approved for ${certificationPath.toUpperCase()} pathway. CLIA ID: ${complianceState.cliaId}.${certificationPath === 'cap' ? ' You have 11 months (330 days) to submit your formal CAP application under Manage → Compliance.' : ' Open Compliance to submit your State Agency Survey Profile (42 CFR §493.1777).'}` });
            closeComplianceModal(); updateUI();
        }
        function onUpgradeComplexityChange() {
            const complexity = document.querySelector('input[name="upgrade-complexity"]:checked')?.value;
            const pathSection = document.getElementById('upgrade-pathway-section');
            const submitBtn = document.getElementById('upgrade-submit-btn');
            const isPpm = complexity === 'ppm';
            if (pathSection) pathSection.hidden = isPpm;
            if (submitBtn) {
                submitBtn.textContent = isPpm
                    ? `Submit Upgrade to PPM · $${gameConfig.ppmFee}`
                    : `Submit Upgrade · $${gameConfig.registrationFee.toLocaleString()}`;
            }
        }
        function openComplexityUpgradeForm() {
            const fromPpm = complianceState.complexity === 'ppm';
            const ppmOptionHtml = fromPpm
                ? ''
                : `<label class="compliance-choice"><input type="radio" name="upgrade-complexity" value="ppm" onchange="onUpgradeComplexityChange()"><strong>Provider-Performed Microscopy (PPM) · $${gameConfig.ppmFee}</strong><span>Moderate-complexity subcategory (42 CFR §493.19) for clinician offices: waived tests + 9 provider-only microscopic exams. Valid 2 years with no routine survey; does not cover automated non-waived lab analyzers.</span></label>`;
            complianceContent.innerHTML = `
                <div class="compliance-section registration-intro"><span class="cap-form-kicker">Updated CMS-116</span><h3>Upgrade from ${fromPpm ? 'Certificate for PPM Procedures' : 'Certificate of Waiver'}</h3><p class="devtools-note">Upgrade your CLIA certificate to Moderate or High Complexity ($${gameConfig.registrationFee.toLocaleString()}) to operate automated non-waived laboratory analyzers and pursue CMS Compliance or CAP Accreditation.</p></div>
                <div class="compliance-section"><h3>Target Complexity</h3>
                    <div class="compliance-grid">
                        ${ppmOptionHtml}
                        <label class="compliance-choice"><input type="radio" name="upgrade-complexity" value="moderate" checked onchange="onUpgradeComplexityChange()"><strong>Moderate Complexity · $${gameConfig.registrationFee.toLocaleString()}</strong><span>Covers waived and moderate-complexity instruments (requires qualified testing staff, method verification, QC, PT, SOP, LIS, and 6-element competencies).</span></label>
                        <label class="compliance-choice"><input type="radio" name="upgrade-complexity" value="high" onchange="onUpgradeComplexityChange()"><strong>High Complexity · $${gameConfig.registrationFee.toLocaleString()}</strong><span>Covers waived, moderate-, and high-complexity testing including in-house manual differentials (requires qualified high-complexity MLS staffing).</span></label>
                    </div>
                </div>
                <div class="compliance-section" id="upgrade-pathway-section"><h3>Certificate Pathway</h3>
                    <div class="compliance-grid certificate-path-grid">
                        <label class="compliance-choice"><input type="radio" name="upgrade-path" value="cms"><strong>CMS Certificate of Compliance</strong><span>State Agency on-site survey (90–180d window, announced ≤14d prior), Form CMS-2567 with 10-day response deadline, and 2-year biennial recertification.</span></label>
                        <label class="compliance-choice"><input type="radio" name="upgrade-path" value="cap" checked><strong>CAP Laboratory Accreditation</strong><span>Submit formal CAP application within 11 months (330 days) of registration; announced initial inspection occurs within 90 days after CAP application submission, with non-monetary 30-day Plans of Correction.</span></label>
                    </div>
                </div>
                <div class="cap-form-actions"><button class="quiz-back-btn" onclick="renderComplianceModal()">Back</button><button class="compliance-action" id="upgrade-submit-btn" onclick="confirmWaiverUpgrade()">Submit Upgrade · $${gameConfig.registrationFee.toLocaleString()}</button></div>`;
        }
        function confirmWaiverUpgrade() {
            const complexity = document.querySelector('input[name="upgrade-complexity"]:checked')?.value;
            const certificationPath = document.querySelector('input[name="upgrade-path"]:checked')?.value;
            if (!complexity) return;
            const prevTitle = complianceState.certificate?.title || 'Certificate of Waiver';
            if (complexity === 'ppm') {
                if (currentBudget < gameConfig.ppmFee) { alert(`Insufficient funds. You need $${gameConfig.ppmFee} to obtain a Certificate for PPM Procedures.`); return; }
                currentBudget -= gameConfig.ppmFee;
                complianceState.complexity = 'ppm';
                complianceState.certificationPath = 'ppm';
                complianceState.agency = 'CMS';
                complianceState.inspectionTimer = 730;
                complianceState.testingDisabled = false;
                complianceState.ppmRenewalNoticeSentDay = null;
                complianceState.ppmFinalNoticeSentDay = null;
                complianceState.ppmLastVerificationDay = currentDay;
                complianceState.ppmNextVerificationDueDay = currentDay + 180;
                complianceState.ppmVerificationNoticeDay = null;
                complianceState.ppmRenewalCount = 0;
                complianceState.certificate = { title: 'Certificate for PPM Procedures', grade: 'ppm', issuedDay: currentDay, expiresDay: currentDay + 730 };
                recordTurnEvent({ category: 'event', severity: 'info', title: 'CLIA Certificate Updated to PPM Procedures', detail: `Updated from ${prevTitle} to Certificate for PPM Procedures ($${gameConfig.ppmFee}, valid 2 years, no routine survey; semi-annual accuracy checks every 180 days). Automated non-waived analyzers still require upgrading to Moderate/High Registration.` });
                renderComplianceModal();
                updateUI();
                return;
            }
            if (!certificationPath) return;
            if (currentBudget < gameConfig.registrationFee) { alert(`Insufficient funds. You need $${gameConfig.registrationFee.toLocaleString()} to upgrade to Moderate/High Complexity.`); return; }
            currentBudget -= gameConfig.registrationFee;
            complianceState.complexity = complexity;
            complianceState.certificationPath = certificationPath;
            complianceState.agency = 'CMS';
            complianceState.inspectionTimer = 90;
            complianceState.testingDisabled = false;
            complianceState.capApplication = null;
            complianceState.capApplicationDeadlineDay = certificationPath === 'cap' ? currentDay + 330 : null;
            complianceState.capApplicationSubmittedDay = null;
            complianceState.capNumber = null;
            complianceState.capInspectionWindowDaysRemaining = null;
            complianceState.capInspectionScheduledDay = null;
            complianceState.capInspectionStatus = null;
            complianceState.capInspectionCycle = null;
            complianceState.capLastInspectionCycle = null;
            complianceState.capAccreditationDay = null;
            complianceState.capNextReinspectionDueDay = null;
            complianceState.capReinspectionWindowStartDay = null;
            complianceState.capReinspectionScheduledDay = null;
            complianceState.capReinspectionWindowDaysRemaining = null;
            complianceState.cmsApplication = null;
            complianceState.cmsApplicationSubmittedDay = null;
            complianceState.cmsSurveyWindowDaysRemaining = null;
            complianceState.cmsInspectionScheduledDay = null;
            complianceState.cmsAdvanceNoticeSentDay = null;
            complianceState.cmsInspectionStatus = null;
            complianceState.cmsInspectionCycle = null;
            complianceState.cmsLastInspectionCycle = null;
            complianceState.cmsCertificationDay = null;
            complianceState.cmsNextReinspectionDueDay = null;
            complianceState.cmsReinspectionWindowStartDay = null;
            complianceState.cmsReinspectionScheduledDay = null;
            complianceState.cmsReinspectionWindowDaysRemaining = null;
            complianceState.ppmRenewalNoticeSentDay = null;
            complianceState.ppmFinalNoticeSentDay = null;
            complianceState.ppmNextVerificationDueDay = null;
            complianceState.ppmLastVerificationDay = null;
            complianceState.ppmVerificationNoticeDay = null;
            complianceState.ppmRenewalCount = 0;
            complianceState.certificate = { title: 'Certificate of Registration', grade: 'registration', issuedDay: currentDay, expiresDay: currentDay + 730 };
            recordTurnEvent({ category: 'event', severity: 'info', title: `CLIA Certificate Upgraded (${complexity} complexity)`, detail: `Upgraded from ${prevTitle} to ${complexity} complexity under the ${certificationPath.toUpperCase()} pathway.${certificationPath === 'cap' ? ' You have 11 months (330 days) to submit your formal CAP application under Manage → Compliance.' : ' Open Compliance to submit your State Agency Survey Profile (42 CFR §493.1777).'}` });
            renderComplianceModal();
            updateUI();
        }
        function upgradeModerateToHighComplexity() {
            if (complianceState.complexity !== 'moderate') return;
            if (!hasQualifiedHighComplexityStaff()) {
                alert('Hire an MLS before upgrading to High Complexity for in-house manual differentials.');
                return;
            }
            if (currentBudget < gameConfig.highComplexityUpgradeFee) {
                alert(`Insufficient funds. Updating CMS-116 to High Complexity costs $${gameConfig.highComplexityUpgradeFee}.`);
                return;
            }
            currentBudget -= gameConfig.highComplexityUpgradeFee;
            complianceState.complexity = 'high';
            complianceState.manualDiffEnabled = true;
            recordTurnEvent({ category: 'event', severity: 'info', title: 'Upgraded to High Complexity (Manual Diffs Enabled)', detail: 'In-house microscopic manual differentials are now active, reducing abnormal send-outs to 1–2%.' });
            renderComplianceModal();
            updateUI();
        }
        function getActualLabComplexity() {
            const activeNonWaived = ownedInstruments.filter(inst => inst.status === 'Online' && !isWaivedInstrument(inst));
            const activeWaived = ownedInstruments.filter(inst => inst.status === 'Online' && isWaivedInstrument(inst));
            const hasActiveHigh = Boolean(activeNonWaived.length && complianceState.manualDiffEnabled && hasQualifiedHighComplexityStaff());
            if (hasActiveHigh) return { level: 'high', label: 'High Complexity', activeNonWaived, activeWaived };
            if (activeNonWaived.length) return { level: 'moderate', label: 'Moderate Complexity', activeNonWaived, activeWaived };
            if (activeWaived.length) return { level: 'waived', label: 'CLIA-Waived Only', activeNonWaived, activeWaived };
            return { level: 'none', label: 'No Active Testing', activeNonWaived, activeWaived };
        }
        function downgradeToCertificateOfWaiver() {
            complianceState.complexity = 'waived';
            complianceState.certificationPath = 'waiver';
            complianceState.agency = 'CMS';
            complianceState.manualDiffEnabled = false;
            complianceState.deficiencies = [];
            complianceState.pocTimer = null;
            complianceState.testingDisabled = false;
            complianceState.capApplication = null;
            complianceState.capApplicationSubmittedDay = null;
            complianceState.capApplicationDeadlineDay = null;
            complianceState.capInspectionWindowDaysRemaining = null;
            complianceState.capInspectionScheduledDay = null;
            complianceState.capInspectionStatus = null;
            complianceState.capInspectionCycle = null;
            complianceState.capLastInspectionCycle = null;
            complianceState.capAccreditationDay = null;
            complianceState.capNextReinspectionDueDay = null;
            complianceState.capReinspectionWindowStartDay = null;
            complianceState.capReinspectionScheduledDay = null;
            complianceState.capReinspectionWindowDaysRemaining = null;
            complianceState.cmsApplication = null;
            complianceState.cmsApplicationSubmittedDay = null;
            complianceState.cmsSurveyWindowDaysRemaining = null;
            complianceState.cmsInspectionScheduledDay = null;
            complianceState.cmsAdvanceNoticeSentDay = null;
            complianceState.cmsInspectionStatus = null;
            complianceState.cmsInspectionCycle = null;
            complianceState.cmsLastInspectionCycle = null;
            complianceState.cmsCertificationDay = null;
            complianceState.cmsNextReinspectionDueDay = null;
            complianceState.cmsReinspectionWindowStartDay = null;
            complianceState.cmsReinspectionScheduledDay = null;
            complianceState.cmsReinspectionWindowDaysRemaining = null;
            complianceState.ppmRenewalNoticeSentDay = null;
            complianceState.ppmFinalNoticeSentDay = null;
            complianceState.ppmNextVerificationDueDay = null;
            complianceState.ppmLastVerificationDay = null;
            complianceState.ppmVerificationNoticeDay = null;
            complianceState.ppmRenewalCount = 0;
            complianceState.certificate = { title: 'Certificate of Waiver', grade: 'waiver', issuedDay: currentDay, expiresDay: currentDay + 730 };
            recordTurnEvent({
                category: 'event',
                severity: 'info',
                title: 'CLIA Certificate Amended to Certificate of Waiver',
                detail: 'Laboratory downgraded from non-waived registration/accreditation to a CLIA Certificate of Waiver matching its waived-only testing menu.'
            });
            closeCapInspectionResults();
            closeCmsInspectionResults();
            renderComplianceModal();
            updateUI();
        }
        function deferCmsForNonWaivedSetup() {
            complianceState.deficiencies = [];
            complianceState.pocTimer = null;
            complianceState.testingDisabled = false;
            complianceState.cmsApplicationSubmittedDay = null;
            complianceState.cmsSurveyWindowDaysRemaining = null;
            complianceState.cmsInspectionScheduledDay = null;
            complianceState.cmsAdvanceNoticeSentDay = null;
            complianceState.cmsInspectionStatus = null;
            complianceState.cmsInspectionCycle = null;
            complianceState.certificate = { title: 'Certificate of Registration', grade: 'registration', issuedDay: complianceState.certificate?.issuedDay ?? currentDay, expiresDay: currentDay + 730 };
            recordTurnEvent({
                category: 'event',
                severity: 'warning',
                title: 'CMS Compliance Survey Deferred Pending Non-Waived Testing',
                detail: 'Place verified Moderate- or High-Complexity testing Online (with QC, PT, SOP, and LIS mapping) and resubmit your CMS Survey Profile.'
            });
            closeCmsInspectionResults();
            renderComplianceModal();
            updateUI();
        }
        function cancelPendingComplianceApplication() {
            if (!complianceState.certificate) return;
            const isCap = complianceState.certificationPath === 'cap' && Number.isFinite(complianceState.capApplicationSubmittedDay);
            const isCms = complianceState.certificationPath === 'cms' && Number.isFinite(complianceState.cmsApplicationSubmittedDay);
            if (!isCap && !isCms) return;
            const label = isCap ? 'formal CAP Accreditation application' : 'CMS State Agency Survey Profile';
            if (!window.confirm(`Withdraw your pending ${label}? Your CLIA Certificate of Registration will remain active so you can reapply later (previously paid fees are not refunded).`)) return;

            complianceState.deficiencies = [];
            complianceState.pocTimer = null;
            complianceState.testingDisabled = false;
            if (isCap) {
                complianceState.capApplication = null;
                complianceState.capApplicationSubmittedDay = null;
                complianceState.capNumber = null;
                complianceState.capInspectionWindowDaysRemaining = null;
                complianceState.capInspectionScheduledDay = null;
                complianceState.capInspectionStatus = null;
                complianceState.capInspectionCycle = null;
                complianceState.capLastInspectionCycle = null;
                complianceState.capAccreditationDay = null;
                complianceState.capNextReinspectionDueDay = null;
                complianceState.capReinspectionWindowStartDay = null;
                complianceState.capReinspectionScheduledDay = null;
                complianceState.capReinspectionWindowDaysRemaining = null;
                complianceState.capApplicationDeadlineDay = Math.max(complianceState.capApplicationDeadlineDay || 0, currentDay + 330);
                closeCapInspectionResults();
                if (capInspectionAlertModal) capInspectionAlertModal.style.display = 'none';
            } else if (isCms) {
                complianceState.cmsApplication = null;
                complianceState.cmsApplicationSubmittedDay = null;
                complianceState.cmsSurveyWindowDaysRemaining = null;
                complianceState.cmsInspectionScheduledDay = null;
                complianceState.cmsAdvanceNoticeSentDay = null;
                complianceState.cmsInspectionStatus = null;
                complianceState.cmsInspectionCycle = null;
                complianceState.cmsLastInspectionCycle = null;
                complianceState.cmsCertificationDay = null;
                complianceState.cmsNextReinspectionDueDay = null;
                complianceState.cmsReinspectionWindowStartDay = null;
                complianceState.cmsReinspectionScheduledDay = null;
                complianceState.cmsReinspectionWindowDaysRemaining = null;
                closeCmsInspectionResults();
                if (cmsInspectionAlertModal) cmsInspectionAlertModal.style.display = 'none';
            }
            complianceState.agency = 'CMS';
            complianceState.certificate = {
                title: 'Certificate of Registration',
                grade: 'registration',
                issuedDay: complianceState.certificate?.issuedDay ?? currentDay,
                expiresDay: complianceState.certificate?.expiresDay ?? (currentDay + 730)
            };
            recordTurnEvent({
                category: 'event',
                severity: 'warning',
                title: isCap ? 'CAP Application Withdrawn' : 'CMS Survey Profile Withdrawn',
                detail: `Withdrew your pending ${label}. Your CLIA Certificate of Registration remains active.`
            });
            renderComplianceModal();
            updateUI();
        }
        function cancelCurrentRegistration() {
            if (!complianceState.certificate) return;
            const currentTitle = complianceState.certificate.title || 'CLIA Certificate';
            if (!window.confirm(`Cancel your current ${currentTitle} (${complianceState.cliaId || 'no CLIA ID'})?\n\nAll Online instruments will be placed Offline until you submit a new Form CMS-116. Previously paid CLIA registration/waiver fees are non-refundable.`)) return;

            ownedInstruments.forEach(inst => {
                inst.status = 'Offline';
            });
            Object.assign(complianceState, {
                certificate: null,
                certificationPath: null,
                complexity: null,
                agency: null,
                inspectionTimer: 90,
                cliaId: null,
                capApplication: null,
                capApplicationDeadlineDay: null,
                capApplicationSubmittedDay: null,
                capNumber: null,
                capInspectionWindowDaysRemaining: null,
                capInspectionScheduledDay: null,
                capInspectionStatus: null,
                capInspectionCycle: null,
                capLastInspectionCycle: null,
                capAccreditationDay: null,
                capNextReinspectionDueDay: null,
                capReinspectionWindowStartDay: null,
                capReinspectionScheduledDay: null,
                capReinspectionWindowDaysRemaining: null,
                capReinspectionNoticeLeadDays: null,
                capReinspectionNoticeSentDay: null,
                cmsApplication: null,
                cmsApplicationSubmittedDay: null,
                cmsSurveyWindowDaysRemaining: null,
                cmsInspectionScheduledDay: null,
                cmsAdvanceNoticeSentDay: null,
                cmsInspectionStatus: null,
                cmsInspectionCycle: null,
                cmsLastInspectionCycle: null,
                cmsCertificationDay: null,
                cmsNextReinspectionDueDay: null,
                cmsReinspectionWindowStartDay: null,
                cmsReinspectionScheduledDay: null,
                cmsReinspectionWindowDaysRemaining: null,
                ppmRenewalNoticeSentDay: null,
                ppmFinalNoticeSentDay: null,
                ppmNextVerificationDueDay: null,
                ppmLastVerificationDay: null,
                ppmVerificationNoticeDay: null,
                ppmRenewalCount: 0,
                pocTimer: null,
                deficiencies: [],
                testingDisabled: false,
                manualDiffEnabled: false
            });
            closeCapInspectionResults();
            closeCmsInspectionResults();
            if (capInspectionAlertModal) capInspectionAlertModal.style.display = 'none';
            if (cmsInspectionAlertModal) cmsInspectionAlertModal.style.display = 'none';
            recordTurnEvent({
                category: 'event',
                severity: 'warning',
                title: `${currentTitle} Cancelled`,
                detail: 'Cancelled active CLIA registration/certificate. All instruments were taken Offline until a new Form CMS-116 is filed.'
            });
            renderOwnedInstrumentSprites();
            renderComplianceModal();
            updateUI();
        }
        function deferCapForNonWaivedSetup() {
            complianceState.deficiencies = [];
            complianceState.pocTimer = null;
            complianceState.testingDisabled = false;
            complianceState.capApplicationSubmittedDay = null;
            complianceState.capInspectionWindowDaysRemaining = null;
            complianceState.capInspectionScheduledDay = null;
            complianceState.capInspectionStatus = null;
            complianceState.capInspectionCycle = null;
            complianceState.capApplicationDeadlineDay = Math.max(complianceState.capApplicationDeadlineDay || 0, currentDay + 180);
            complianceState.certificate = { title: 'Certificate of Registration', grade: 'registration', issuedDay: complianceState.certificate?.issuedDay ?? currentDay, expiresDay: currentDay + 730 };
            recordTurnEvent({
                category: 'event',
                severity: 'warning',
                title: 'CAP Accreditation Deferred Pending Non-Waived Testing',
                detail: 'Place verified Moderate- or High-Complexity testing Online (with QC, PT, SOP, and LIS mapping) and reapply for CAP Accreditation.'
            });
            closeCapInspectionResults();
            renderComplianceModal();
            updateUI();
        }
        function amendComplexityToModerate() {
            complianceState.complexity = 'moderate';
            complianceState.manualDiffEnabled = false;
            complianceState.permanentActions.push('Amended CLIA Form CMS-116 complexity from High Complexity to Moderate Complexity to match active testing scope.');
            complianceState.deficiencies = complianceState.deficiencies.filter(item => item.id !== 'complexity-mismatch' && item.id !== 'staff');
            recordTurnEvent({
                category: 'event',
                severity: 'info',
                title: 'CLIA Complexity Amended to Moderate',
                detail: 'Updated Form CMS-116 to Moderate Complexity so certificate scope matches active automated testing.'
            });
            if (!complianceState.deficiencies.length && complianceState.pocTimer !== null) {
                if (complianceState.capInspectionStatus === 'poc') complianceState.agency = 'CAP';
                awardGoldCertificate();
            }
            renderComplianceModal();
            updateUI();
        }
        function enableHighComplexityFromPoc() {
            if (!hasQualifiedHighComplexityStaff()) {
                alert('Hire an MLS first to perform High-Complexity in-house manual differentials.');
                return;
            }
            complianceState.manualDiffEnabled = true;
            complianceState.permanentActions.push('Activated High-Complexity in-house microscopic manual differentials with qualified MLS staffing.');
            complianceState.deficiencies = complianceState.deficiencies.filter(item => item.id !== 'complexity-mismatch' && item.id !== 'staff');
            recordTurnEvent({
                category: 'event',
                severity: 'info',
                title: 'High-Complexity Testing Activated (Manual Diffs)',
                detail: 'In-house microscopic manual differentials are now active, satisfying High-Complexity inspection scope.'
            });
            if (!complianceState.deficiencies.length && complianceState.pocTimer !== null) {
                if (complianceState.capInspectionStatus === 'poc') complianceState.agency = 'CAP';
                awardGoldCertificate();
            }
            renderComplianceModal();
            updateUI();
        }
        function getInspectionDeficiencies(isCap = false) {
            const findings = [];
            const actual = getActualLabComplexity();
            const activeAnalyzers = actual.activeNonWaived;
            const fee = amount => (isCap ? 0 : amount);
            const targetComplexity = complianceState.complexity || 'moderate';

            if ((targetComplexity === 'moderate' || targetComplexity === 'high') && !activeAnalyzers.length) {
                const actualDesc = actual.level === 'waived'
                    ? 'only CLIA-waived testing'
                    : 'no active Online non-waived analyzers';
                findings.push({
                    id: 'no-nonwaived-testing',
                    blocksAccreditation: true,
                    requiresActualFix: true,
                    severityLevel: 'condition',
                    cfr: '42 CFR §493.1777',
                    text: `Applied for ${targetComplexity.toUpperCase()} Complexity ${isCap ? 'CAP Accreditation' : 'CMS Certificate of Compliance'}, but the laboratory currently has ${actualDesc}. ${isCap ? 'CAP only accredits active non-waived (Moderate or High Complexity) testing and cannot award accreditation to a waived-only laboratory.' : 'CMS cannot award a Certificate of Compliance without active non-waived patient testing to observe and survey.'}`,
                    fine: 0,
                    nonMonetary: true,
                    action: 'Either downgrade your CLIA certificate to a Certificate of Waiver (for waived-only testing) or bring a verified non-waived analyzer Online and reschedule the survey.'
                });
                if (targetComplexity === 'high' && (!complianceState.staffQualified || !hasQualifiedHighComplexityStaff())) {
                    findings.push({ id: 'staff', severityLevel: 'condition', cfr: '42 CFR §493.1489', text: 'High Complexity laboratory lacks qualified MLS testing personnel.', fine: fee(10000), nonMonetary: isCap, action: 'Qualified High Complexity personnel verified and documented.' });
                }
                return findings;
            }

            if (targetComplexity === 'high' && actual.level !== 'high') {
                findings.push({
                    id: 'complexity-mismatch',
                    requiresActualFix: true,
                    severityLevel: 'condition',
                    cfr: '42 CFR §493.51',
                    text: `Applied for High Complexity ${isCap ? 'CAP Accreditation' : 'CMS Certificate of Compliance'}, but only Moderate-Complexity automated testing is currently active (no High-Complexity testing such as in-house manual differentials is being performed).`,
                    fine: 0,
                    nonMonetary: true,
                    action: 'Amend Form CMS-116 to Moderate Complexity, or activate High-Complexity in-house manual differentials with qualified MLS staff.'
                });
            }
            if (targetComplexity === 'high' && (!complianceState.staffQualified || !hasQualifiedHighComplexityStaff())) {
                findings.push({ id: 'staff', severityLevel: 'condition', cfr: '42 CFR §493.1489', text: 'High Complexity laboratory lacks qualified MLS testing personnel.', fine: fee(10000), nonMonetary: isCap, action: 'Qualified High Complexity personnel verified and documented.' });
            }
            const activeAnalyzersVerified = activeAnalyzers.every(inst => requiredVerificationStudies.every(key => inst.studies?.[key] === 'Pass') && isInstrumentVerified(inst));
            if (!activeAnalyzersVerified) {
                findings.push({ id: 'checklist-verification', severityLevel: 'condition', cfr: '42 CFR §493.1253', text: 'The pre-inspection checklist is incomplete: non-waived instrument verification records are not 100% complete.', fine: fee(10000), nonMonetary: isCap, action: 'All non-waived instruments must complete 4-part method verification before clinical reporting.' });
            }
            activeAnalyzers.forEach(inst => {
                const studiesComplete = requiredVerificationStudies.every(key => inst.studies?.[key] === 'Pass');
                if (!studiesComplete) {
                    findings.push({ id: `verification-${inst.id}`, severityLevel: 'condition', cfr: '42 CFR §493.1253', text: `${inst.name} was placed Online before all verification studies were completed.`, fine: fee(15000), nonMonetary: isCap, action: `${inst.name} release workflow requires completed Accuracy, Precision, AMR, and Reference Interval verification.` });
                }
            });
            activeAnalyzers.forEach(inst => {
                if ((inst.activeQcIssue && !inst.activeQcIssue.resolved) || (getQcMonthStatus(inst, getCurrentQcMonthKey()) === 'Out of Control' && inst.qc !== 'Verified' && inst.qc !== 'Pass')) {
                    findings.push({ id: `qc-${inst.id}`, severityLevel: 'condition', cfr: '42 CFR §493.1256', text: `${inst.name} has an unresolved out-of-control QC failure without documented corrective action.`, fine: fee(7500), nonMonetary: isCap, action: 'QC troubleshooting, corrective action, and patient-impact lookback documented.' });
                }
            });
            activeAnalyzers.forEach(inst => {
                if (!inst.ptEnrolled) {
                    findings.push({ id: `pt-${inst.id}`, severityLevel: 'condition', cfr: '42 CFR §493.801', text: `${inst.name} has no proficiency testing enrollment on file.`, fine: fee(7500), nonMonetary: isCap, action: `Enroll ${inst.name} in CMS-approved external proficiency testing.` });
                }
            });
            activeAnalyzers.forEach(inst => {
                if (!inst.sopSigned) {
                    findings.push({ id: `sop-${inst.id}`, severityLevel: 'standard', cfr: '42 CFR §493.1251', text: `${inst.name} is operating without a Medical Director–signed SOP.`, fine: fee(5000), nonMonetary: isCap, action: `Medical Director review and sign-off completed for ${inst.name} SOP.` });
                }
                if (!inst.lisMapping?.signed) {
                    findings.push({ id: `lis-${inst.id}`, severityLevel: 'standard', cfr: '42 CFR §493.1291', text: `${inst.name} lacks signed LIS interface mapping verification.`, fine: fee(5000), nonMonetary: isCap, action: `LIS result transmission and report format verified and signed off for ${inst.name}.` });
                }
                const worker = personnel.find(m => m.id === inst.staffAssignmentId);
                if (worker) {
                    const comp = getStaffCompetencyStatus(worker, inst.catalogId);
                    if (comp.status === 'untrained' || comp.status === 'overdue') {
                        findings.push({ id: `competency-${worker.id}-${inst.id}`, severityLevel: 'standard', cfr: '42 CFR §493.1235', text: `${worker.title} assigned to ${inst.name} has ${comp.status === 'untrained' ? 'missing initial training' : `overdue ${comp.nextLabel} 6-element competency assessment`}.`, fine: fee(5000), nonMonetary: isCap, action: `Documented per-analyzer training and 6-element competency sign-off for ${worker.title}.` });
                    }
                }
            });
            return findings;
        }
        function runInspection() {
            runCmsInspection();
        }
        function openCmsApplicationForm() {
            if (!complianceState.certificate || complianceState.certificationPath !== 'cms' || complianceState.cmsApplicationSubmittedDay !== null) return;
            const actual = getActualLabComplexity();
            const mismatchWarning = actual.level !== complianceState.complexity
                ? `<div class="instrument-readiness-warning"><strong>Complexity readiness warning:</strong> Your CLIA registration is <strong>${(complianceState.complexity || '').toUpperCase()} Complexity</strong>, but your lab currently has <strong>${actual.label}</strong> Online. Under 42 CFR §493.1777, the State Survey Agency must observe active ${complianceState.complexity}-complexity testing during the initial survey, or your Certificate of Compliance will be <strong>withheld</strong>.</div>`
                : '';
            const defaultDirector = window.labCloud?.getLiveChatState?.()?.currentUsername || '';
            complianceContent.innerHTML = `
                <div class="compliance-section registration-intro"><span class="cap-form-kicker">Simulated CMS Compliance Pathway · 42 CFR §493.1777</span><h3>State Agency Compliance Survey Profile (Form CMS-116 Supplement)</h3><p class="devtools-note">Submit your laboratory testing profile to the State Survey Agency to enter the initial CLIA inspection queue. Under 42 CFR §493.1777, the initial on-site survey occurs 90 days to 12 months after registration (scheduled in 90–180 days in-game) with up to <strong>14 days advance notice</strong>.</p></div>
                ${mismatchWarning}
                <div class="cap-application-form">
                    <label>Laboratory name<input id="cms-lab-name" type="text" autocomplete="organization" placeholder="e.g. Example Community Clinical Laboratory" value="${escapeStatChatHtml(complianceState.cmsApplication?.labName || '')}" required></label>
                    <label>Laboratory director<input id="cms-director-name" type="text" autocomplete="name" placeholder="Director name" value="${escapeStatChatHtml(complianceState.cmsApplication?.directorName || defaultDirector)}" required></label>
                    <label class="cap-program-field">Annual Non-Waived Volume Schedule (CMS Fee Tier)<select id="cms-volume-schedule" onchange="updateCmsVolumeDescription()" required><option value="">Select volume schedule</option><option value="Schedule A">Schedule A — Low Volume (≤ 2,000 non-waived tests/yr)</option><option value="Schedule B">Schedule B — Small Lab (2,001–10,000 tests/yr)</option><option value="Schedule C">Schedule C — Mid-Size Lab (10,001–25,000 tests/yr)</option><option value="Schedule D">Schedule D — High-Volume Lab (25,001–50,000 tests/yr)</option><option value="Schedule E">Schedule E — Large Core Lab (50,001–75,000 tests/yr)</option></select><small id="cms-volume-description" class="cap-program-description">Select your projected annual non-waived hematology test volume tier for CMS biennial compliance fee scheduling.</small></label>
                    <label class="cap-program-field">Declared CLIA Specialty &amp; Complexity<input id="cms-specialty-display" type="text" value="Hematology (${(complianceState.complexity || 'moderate').toUpperCase()} Complexity · CLIA ID ${complianceState.cliaId || 'Pending'})" readonly></label>
                    <label class="cap-attestation"><input id="cms-attestation" type="checkbox"><span>I attest under 42 CFR §493.1777 that this laboratory permits CMS / State Agency surveyors on-site access to observe testing, interview personnel, and inspect records.</span></label>
                </div>
                <div class="cap-form-actions"><button class="quiz-back-btn" onclick="renderComplianceModal()">Back to Compliance</button><button class="compliance-action" onclick="submitCmsApplication()">Submit CMS Survey Profile</button></div>`;
        }
        function updateCmsVolumeDescription() {
            const descriptions = {
                'Schedule A': 'Low-volume tier (≤2,000 tests/yr) — typical for a newly transitioning benchtop clinic laboratory.',
                'Schedule B': 'Small laboratory tier (2,001–10,000 tests/yr) — fits an early single-tech Moderate-Complexity hematology bench.',
                'Schedule C': 'Mid-size tier (10,001–25,000 tests/yr) — typical for an active Mid-Range Hematology Analyzer (85–120 CBCs/day).',
                'Schedule D': 'High-volume tier (25,001–50,000 tests/yr) — fits a busy Mid-Range or multi-analyzer hematology service.',
                'Schedule E': 'Large core lab tier (50,001–75,000+ tests/yr) — fits a Top-Tier autoloader hematology analyzer (250–350 CBCs/day).'
            };
            const sched = document.getElementById('cms-volume-schedule')?.value;
            const desc = document.getElementById('cms-volume-description');
            if (desc) desc.textContent = descriptions[sched] || 'Select your projected annual non-waived hematology test volume tier for CMS biennial compliance fee scheduling.';
        }
        function submitCmsApplication() {
            const labName = document.getElementById('cms-lab-name')?.value.trim();
            const directorName = document.getElementById('cms-director-name')?.value.trim();
            const volumeSchedule = document.getElementById('cms-volume-schedule')?.value;
            const attested = document.getElementById('cms-attestation')?.checked;
            if (!labName || !directorName || !volumeSchedule || !attested) {
                alert('Complete all CMS Survey Profile fields and confirm the 42 CFR §493.1777 surveyor access attestation.');
                return;
            }
            const scheduledDay = currentDay + Math.floor(Math.random() * 91) + 90;
            complianceState.cmsApplication = {
                labName,
                directorName,
                volumeSchedule,
                specialty: 'Hematology',
                complexity: complianceState.complexity,
                submittedDay: currentDay
            };
            complianceState.cmsApplicationSubmittedDay = currentDay;
            complianceState.cmsInspectionScheduledDay = scheduledDay;
            complianceState.cmsSurveyWindowDaysRemaining = Math.max(0, scheduledDay - currentDay);
            complianceState.cmsAdvanceNoticeSentDay = null;
            complianceState.cmsInspectionStatus = 'window-open';
            complianceState.cmsInspectionCycle = 'initial';
            complianceState.cmsLastInspectionCycle = null;
            complianceState.cmsCertificationDay = null;
            complianceState.cmsNextReinspectionDueDay = null;
            complianceState.cmsReinspectionWindowStartDay = null;
            complianceState.cmsReinspectionScheduledDay = null;
            complianceState.cmsReinspectionWindowDaysRemaining = null;
            recordTurnEvent({
                category: 'event',
                severity: 'info',
                title: `CMS Survey Profile Submitted (${complianceState.cliaId})`,
                detail: `Entered the State Survey Agency initial inspection window (90–180 days · ${volumeSchedule}). You will receive up to 14 days advance notice before your announced survey.`
            });
            renderComplianceModal();
            updateUI();
        }
        function runCmsInspection() {
            if (!complianceState.certificate || complianceState.certificationPath !== 'cms') return;
            const isRecert = complianceState.cmsInspectionStatus === 'reinspection-window' || complianceState.certificate.grade === 'gold';
            complianceState.cmsSurveyWindowDaysRemaining = null;
            complianceState.cmsInspectionScheduledDay = null;
            complianceState.cmsReinspectionWindowDaysRemaining = null;
            complianceState.cmsReinspectionScheduledDay = null;
            complianceState.cmsAdvanceNoticeSentDay = null;
            complianceState.deficiencies = getInspectionDeficiencies(false);
            complianceState.cmsInspectionCycle = isRecert ? 'recertification' : 'initial';
            complianceState.cmsInspectionStatus = 'results-ready';
            openCmsInspectionAlert();
            renderComplianceModal();
            updateUI();
        }
        function openCmsInspectionAlert() {
            const titleEl = document.getElementById('cms-inspection-alert-title');
            const descEl = document.getElementById('cms-inspection-alert-desc');
            const isRecert = complianceState.cmsInspectionCycle === 'recertification';
            if (titleEl) {
                titleEl.textContent = isRecert
                    ? 'CMS biennial recertification surveyor has arrived'
                    : 'CMS State Agency surveyor has arrived';
            }
            if (descEl) {
                descEl.textContent = isRecert
                    ? 'Your biennial CLIA recertification survey (42 CFR §493.1777) has concluded. Your simulated Form CMS-2567 survey results are ready to review.'
                    : 'The on-site CLIA compliance survey (42 CFR Part 493) has concluded. Your simulated Form CMS-2567 survey results are ready to review.';
            }
            if (cmsInspectionAlertModal) cmsInspectionAlertModal.style.display = 'flex';
        }
        function showCmsInspectionResults() {
            if (cmsInspectionAlertModal) cmsInspectionAlertModal.style.display = 'none';
            if (complianceState.cmsInspectionStatus === 'results-ready') {
                const blockedNoNonWaived = (complianceState.deficiencies || []).some(item => item.blocksAccreditation);
                if (blockedNoNonWaived) {
                    complianceState.cmsInspectionStatus = 'withheld';
                    complianceState.pocTimer = null;
                } else if (!complianceState.deficiencies.length) {
                    complianceState.agency = 'CMS';
                    awardGoldCertificate();
                } else {
                    complianceState.cmsInspectionStatus = 'poc';
                    complianceState.pocTimer = 10; // 42 CFR §493.1816: 10 calendar days to return Form CMS-2567 PoC/AOC
                }
            }
            renderCmsInspectionResults();
            if (cmsInspectionResultsModal) cmsInspectionResultsModal.style.display = 'flex';
            renderComplianceModal();
            updateUI();
        }
        function renderCmsInspectionResults() {
            if (!cmsInspectionResultsContent) return;
            const passed = complianceState.cmsInspectionStatus === 'complete';
            const withheld = complianceState.cmsInspectionStatus === 'withheld';
            const inspectionCycle = passed ? complianceState.cmsLastInspectionCycle : complianceState.cmsInspectionCycle;
            const wasRecert = inspectionCycle === 'recertification';
            const findings = complianceState.deficiencies || [];
            const conditionCount = findings.filter(f => f.severityLevel === 'condition').length;
            const labelForFinding = item => {
                if (item.id === 'no-nonwaived-testing') return 'Ineligible testing complexity (Compliance Withheld)';
                if (item.id === 'complexity-mismatch') return 'Complexity scope mismatch';
                if (item.id.startsWith('verification-') || item.id === 'checklist-verification') return 'Method verification';
                if (item.id.startsWith('qc-')) return 'Quality control';
                if (item.id.startsWith('pt-')) return 'Proficiency testing';
                if (item.id.startsWith('sop-')) return 'Procedure manual (SOP)';
                if (item.id.startsWith('lis-')) return 'Postanalytic / LIS reporting';
                if (item.id.startsWith('competency-')) return 'Personnel competency';
                if (item.id === 'staff') return 'Testing personnel qualifications';
                return item.id;
            };
            const resultRows = findings.length
                ? `<div class="cap-results-list">${findings.map((item, index) => {
                    const isCondition = item.severityLevel === 'condition';
                    const levelBadge = `<span class="cms-level-badge ${isCondition ? 'condition' : 'standard'}">${isCondition ? 'Condition-Level · AOC Required' : 'Standard-Level · PoC Required'}</span>`;
                    const cfrTag = item.cfr ? `<span class="cms-cfr-tag">${item.cfr}</span>` : '';
                    return `<article class="cap-results-finding"><strong>Citation ${index + 1} · ${labelForFinding(item)}${levelBadge}${cfrTag}</strong><p>${item.text}</p><small>Required corrective action: ${item.action}${item.blocksAccreditation ? '' : ` · ${item.fine ? `Subpart R penalty/remediation: $${item.fine.toLocaleString()}` : 'Administrative amendment required'}`}</small></article>`;
                }).join('')}</div>`
                : '<p class="devtools-note">No deficiencies were cited on Form CMS-2567 during the State Agency survey.</p>';
            const bannerTitle = passed
                ? (wasRecert ? 'Certificate of Compliance renewed' : 'Certificate of Compliance awarded')
                : withheld
                    ? 'Certificate of Compliance withheld — Testing complexity mismatch'
                    : `Form CMS-2567 Issued · 10-Day Response Required`;
            const bannerDesc = passed
                ? (wasRecert ? 'Your laboratory passed its biennial CMS recertification survey under 42 CFR §493.1777. Your Certificate of Compliance has been renewed for another two-year cycle.' : 'Your laboratory passed its initial CMS State Agency survey under 42 CFR Part 493 and has been awarded a Certificate of Compliance (valid 2 years).')
                : withheld
                    ? 'CMS cannot award a Certificate of Compliance because your laboratory has no active non-waived testing Online to survey. Choose below to downgrade to a Certificate of Waiver (for waived-only testing) or defer and reschedule once verified non-waived testing is Online.'
                    : `The ${wasRecert ? 'biennial CMS recertification' : 'initial CMS State Agency'} survey cited ${findings.length} deficiency(ies) on Form CMS-2567${conditionCount ? ` (including ${conditionCount} Condition-Level requiring a Credible Allegation of Compliance)` : ''}. Under 42 CFR §493.1816, submit your signed response within ${complianceState.pocTimer} calendar days to avoid Subpart R testing suspension.`;
            const actionsHtml = passed
                ? '<button class="quiz-back-btn" onclick="closeCmsInspectionResults()">Return to Lab</button>'
                : withheld
                    ? `<button class="compliance-action" onclick="downgradeToCertificateOfWaiver()">Downgrade to Certificate of Waiver ($0)</button><button class="quiz-back-btn" onclick="deferCmsForNonWaivedSetup()">Defer &amp; Reschedule After Adding Non-Waived Testing</button>`
                    : '<button class="compliance-action" onclick="closeCmsInspectionResults(); openComplianceModal()">Open Form CMS-2567 Response</button><button class="quiz-back-btn" onclick="closeCmsInspectionResults()">Return to Lab</button>';
            cmsInspectionResultsContent.innerHTML = `
                <section class="cap-results-banner ${passed ? '' : 'fail'}"><div class="cap-results-status-mark" aria-hidden="true">${passed ? '✓' : '!'}</div><div><h3>${bannerTitle}</h3><p>${bannerDesc}</p></div></section>
                <div class="compliance-section"><h3>Form CMS-2567 · Statement of Deficiencies</h3>${resultRows}</div>
                <div class="cap-results-actions">${actionsHtml}</div>`;
        }
        function closeCmsInspectionResults() {
            if (cmsInspectionResultsModal) cmsInspectionResultsModal.style.display = 'none';
        }
        function openCapApplicationForm() {
            if (!complianceState.certificate || complianceState.certificationPath !== 'cap' || currentDay > complianceState.capApplicationDeadlineDay || Number.isFinite(complianceState.capApplicationSubmittedDay)) return;
            const actual = getActualLabComplexity();
            const mismatchWarning = actual.level !== complianceState.complexity
                ? `<div class="instrument-readiness-warning"><strong>Complexity readiness warning:</strong> Your CLIA registration is <strong>${(complianceState.complexity || '').toUpperCase()} Complexity</strong>, but your lab currently has <strong>${actual.label}</strong> Online. If CAP inspects before you have active ${complianceState.complexity}-complexity testing running, accreditation will be <strong>withheld</strong> (or cited for complexity mismatch).</div>`
                : '';
            complianceContent.innerHTML = `
                <div class="compliance-section cap-application-intro"><span class="cap-form-kicker">Simulated Accreditation Pathway · CAP Model</span><h3>Simulated Laboratory Accreditation Application</h3><p class="devtools-note">Complete this formal CAP accreditation application to open your <strong>90-day initial inspection window</strong>. As soon as your application is submitted, the CAP inspection team leader will immediately announce your scheduled inspection date within the 90-day window. <em>Educational simulation only — not an official CAP form or submission.</em></p></div>
                ${mismatchWarning}
                <div class="cap-application-form">
                    <label>Laboratory name<input id="cap-lab-name" type="text" autocomplete="organization" placeholder="e.g. Example Community Clinical Laboratory" required></label>
                    <label>Laboratory director<input id="cap-director-name" type="text" autocomplete="name" placeholder="Director name" required></label>
                    <label class="cap-program-field">Accreditation program<select id="cap-program" onchange="updateCapProgramDescription()" required><option value="">Select a program</option><option value="LAP">LAP — Laboratory Accreditation (clinical patient testing; CLIA)</option><option value="BAP">BAP — Biorepository Accreditation (research biospecimens)</option><option value="RLAP">RLAP — Reproductive Laboratory Accreditation (ART, embryology, andrology)</option><option value="FDT">FDT — Forensic Drug Testing (workplace and forensic testing)</option></select><small id="cap-program-description" class="cap-program-description">Choose the program that matches your laboratory's activities.</small></label>
                    <label class="cap-attestation"><input id="cap-attestation" type="checkbox"><span>I attest that the simulated laboratory is prepared for an accreditation inspection.</span></label>
                </div>
                <div class="cap-form-actions"><button class="quiz-back-btn" onclick="renderComplianceModal()">Back to Compliance</button><button class="compliance-action" onclick="submitCapApplication()">Submit Simulated CAP Application</button></div>`;
        }
        function submitCapApplication() {
            const labName = document.getElementById('cap-lab-name')?.value.trim();
            const directorName = document.getElementById('cap-director-name')?.value.trim();
            const program = document.getElementById('cap-program')?.value;
            const attested = document.getElementById('cap-attestation')?.checked;
            if (!labName || !directorName || !program || !attested) {
                alert('Complete all application fields and confirm the readiness attestation.');
                return;
            }
            const initialOffsetDays = Math.floor(Math.random() * 46) + 45; // Mutually scheduled date within the 90-day initial window (45–90 days out)
            complianceState.capApplication = { labName, directorName, program, submittedDay: currentDay };
            complianceState.capApplicationSubmittedDay = currentDay;
            complianceState.capNumber ||= `CAP-${Math.floor(100000 + Math.random() * 900000)}`;
            complianceState.capInspectionWindowDaysRemaining = initialOffsetDays;
            complianceState.capInspectionScheduledDay = currentDay + initialOffsetDays;
            complianceState.capInspectionStatus = 'window-open';
            complianceState.capInspectionCycle = 'initial';
            complianceState.capLastInspectionCycle = null;
            complianceState.capAccreditationDay = null;
            complianceState.capNextReinspectionDueDay = null;
            complianceState.capReinspectionWindowStartDay = null;
            complianceState.capReinspectionScheduledDay = null;
            complianceState.capReinspectionWindowDaysRemaining = null;
            complianceState.capReinspectionNoticeLeadDays = null;
            complianceState.capReinspectionNoticeSentDay = null;
            recordTurnEvent({
                category: 'compliance',
                severity: 'info',
                title: `CAP Initial Inspection Date Announced · Day ${complianceState.capInspectionScheduledDay}`,
                detail: `Your formal CAP application (${complianceState.capNumber}) opened the 90-day initial inspection window. The CAP team leader has coordinated and announced your initial inspection date: Day ${complianceState.capInspectionScheduledDay} (in ${initialOffsetDays} days).`
            });
            renderComplianceModal();
            updateUI();
        }
        function updateCapProgramDescription() {
            const descriptions = {
                LAP: 'Clinical and diagnostic patient testing; this program has CMS deemed status for CLIA.',
                BAP: 'Facilities that collect, process, store, and distribute human biospecimens for research.',
                RLAP: 'Assisted reproductive technology (ART), embryology, and andrology laboratories.',
                FDT: 'Workplace and forensic urine or oral-fluid drug testing.'
            };
            const program = document.getElementById('cap-program')?.value;
            const description = document.getElementById('cap-program-description');
            if (description) description.textContent = descriptions[program] || 'Choose the program that matches your laboratory\'s activities.';
        }
        function runCapInspection() {
            const initialInspection = complianceState.capInspectionStatus === 'window-open' && complianceState.capApplicationSubmittedDay !== null;
            const reaccreditationInspection = complianceState.capInspectionStatus === 'reinspection-window' && complianceState.certificationPath === 'cap';
            if (!initialInspection && !reaccreditationInspection) return;
            complianceState.capInspectionWindowDaysRemaining = null;
            complianceState.capInspectionScheduledDay = null;
            complianceState.capReinspectionWindowDaysRemaining = null;
            complianceState.capReinspectionScheduledDay = null;
            complianceState.deficiencies = getInspectionDeficiencies(true);
            complianceState.capInspectionCycle = complianceState.capInspectionStatus === 'reinspection-window' ? 'reaccreditation' : 'initial';
            complianceState.capInspectionStatus = 'results-ready';
            openCapInspectionAlert();
            renderComplianceModal();
            updateUI();
        }
        function openCapInspectionAlert() {
            if (capInspectionAlertModal) capInspectionAlertModal.style.display = 'flex';
        }
        function showCapInspectionResults() {
            if (capInspectionAlertModal) capInspectionAlertModal.style.display = 'none';
            if (complianceState.capInspectionStatus === 'results-ready') {
                const blockedNoNonWaived = (complianceState.deficiencies || []).some(item => item.blocksAccreditation);
                if (blockedNoNonWaived) {
                    complianceState.capInspectionStatus = 'withheld';
                    complianceState.pocTimer = null;
                } else if (!complianceState.deficiencies.length) {
                    complianceState.agency = 'CAP';
                    awardGoldCertificate();
                } else {
                    complianceState.capInspectionStatus = 'poc';
                    complianceState.pocTimer = 30;
                }
            }
            renderCapInspectionResults();
            if (capInspectionResultsModal) capInspectionResultsModal.style.display = 'flex';
            renderComplianceModal();
            updateUI();
        }
        function renderCapInspectionResults() {
            if (!capInspectionResultsContent) return;
            const passed = complianceState.capInspectionStatus === 'complete';
            const withheld = complianceState.capInspectionStatus === 'withheld';
            const inspectionCycle = passed ? complianceState.capLastInspectionCycle : complianceState.capInspectionCycle;
            const wasReaccreditation = inspectionCycle === 'reaccreditation';
            const findings = complianceState.deficiencies || [];
            const labelForFinding = item => {
                if (item.id === 'no-nonwaived-testing') return 'Ineligible testing complexity (Accreditation Withheld)';
                if (item.id === 'complexity-mismatch') return 'Complexity scope mismatch';
                if (item.id.startsWith('verification-')) return 'Instrument verification';
                if (item.id.startsWith('qc-')) return 'Quality control';
                if (item.id.startsWith('competency-')) return 'Personnel competency';
                return item.id;
            };
            const resultRows = findings.length
                ? `<div class="cap-results-list">${findings.map((item, index) => `<article class="cap-results-finding"><strong>Finding ${index + 1} · ${labelForFinding(item)}</strong><p>${item.text}</p><small>Corrective action: ${item.action}${item.blocksAccreditation ? '' : ` · ${item.nonMonetary || !item.fine ? 'Non-monetary CAP deficiency (30-day POC response required)' : `Fine: $${item.fine.toLocaleString()}`}`}</small></article>`).join('')}</div>`
                : '<p class="devtools-note">No deficiencies were identified during the CAP inspection.</p>';
            const bannerTitle = passed
                ? (wasReaccreditation ? 'Accreditation renewed' : 'Accreditation awarded')
                : withheld
                    ? 'Accreditation withheld — Testing complexity mismatch'
                    : 'Plan of Correction required';
            const bannerDesc = passed
                ? (wasReaccreditation ? 'The laboratory passed its CAP reaccreditation inspection and its accreditation has been renewed for another two-year cycle.' : 'The laboratory passed its initial CAP inspection and has been awarded a Certificate of Accreditation.')
                : withheld
                    ? 'CAP Accreditation cannot be awarded because this laboratory has no active non-waived testing Online. Choose below whether to downgrade to a Certificate of Waiver (for waived-only testing) or defer CAP until you bring verified non-waived testing Online.'
                    : `The ${wasReaccreditation ? 'CAP reaccreditation' : 'initial CAP'} inspection identified ${findings.length} finding(s). Resolve them within ${complianceState.pocTimer} days.`;
            const actionsHtml = passed
                ? '<button class="quiz-back-btn" onclick="closeCapInspectionResults()">Return to Lab</button>'
                : withheld
                    ? `<button class="compliance-action" onclick="downgradeToCertificateOfWaiver()">Downgrade to Certificate of Waiver ($0)</button><button class="quiz-back-btn" onclick="deferCapForNonWaivedSetup()">Defer &amp; Reapply After Adding Non-Waived Testing</button>`
                    : '<button class="compliance-action" onclick="closeCapInspectionResults(); openComplianceModal()">Open Plan of Correction</button><button class="quiz-back-btn" onclick="closeCapInspectionResults()">Return to Lab</button>';
            capInspectionResultsContent.innerHTML = `
                <section class="cap-results-banner ${passed ? '' : 'fail'}"><div class="cap-results-status-mark" aria-hidden="true">${passed ? '✓' : '!'}</div><div><h3>${bannerTitle}</h3><p>${bannerDesc}</p></div></section>
                <div class="compliance-section"><h3>Inspection findings</h3>${resultRows}</div>
                <div class="cap-results-actions">${actionsHtml}</div>`;
        }
        function closeCapInspectionResults() {
            if (capInspectionResultsModal) capInspectionResultsModal.style.display = 'none';
        }
        function awardGoldCertificate() {
            complianceState.certificate = { ...complianceState.certificate, title: complianceState.agency === 'CAP' ? 'Certificate of Accreditation' : 'Certificate of Compliance', grade: 'gold' };
            complianceState.certificate.expiresDay = currentDay + 730;
            complianceState.inspectionTimer = 730; complianceState.pocTimer = null; complianceState.deficiencies = []; complianceState.testingDisabled = false;
            if (complianceState.agency === 'CAP') {
                complianceState.capLastInspectionCycle = complianceState.capInspectionCycle || complianceState.capLastInspectionCycle || 'initial';
                if (complianceState.capInspectionCycle === 'reaccreditation' && Number.isFinite(complianceState.capNextReinspectionDueDay)) {
                    complianceState.capNextReinspectionDueDay += 730;
                } else {
                    complianceState.capAccreditationDay = currentDay;
                    complianceState.capNextReinspectionDueDay = currentDay + 730;
                }
                complianceState.capReinspectionWindowStartDay = complianceState.capNextReinspectionDueDay - 90;
                complianceState.certificate.expiresDay = complianceState.capNextReinspectionDueDay;
                complianceState.capReinspectionWindowDaysRemaining = null;
                complianceState.capReinspectionScheduledDay = null;
                complianceState.capReinspectionNoticeLeadDays = null;
                complianceState.capReinspectionNoticeSentDay = null;
                complianceState.capInspectionStatus = 'complete';
                complianceState.capInspectionCycle = null;
            } else if (complianceState.certificationPath === 'cms') {
                complianceState.cmsLastInspectionCycle = complianceState.cmsInspectionCycle || complianceState.cmsLastInspectionCycle || 'initial';
                if (complianceState.cmsInspectionCycle === 'recertification' && Number.isFinite(complianceState.cmsNextReinspectionDueDay)) {
                    complianceState.cmsNextReinspectionDueDay += 730;
                } else {
                    complianceState.cmsCertificationDay = currentDay;
                    complianceState.cmsNextReinspectionDueDay = currentDay + 730;
                }
                complianceState.cmsReinspectionWindowStartDay = complianceState.cmsNextReinspectionDueDay - 90;
                complianceState.certificate.expiresDay = complianceState.cmsNextReinspectionDueDay;
                complianceState.cmsReinspectionWindowDaysRemaining = null;
                complianceState.cmsReinspectionScheduledDay = null;
                complianceState.cmsAdvanceNoticeSentDay = null;
                complianceState.cmsInspectionStatus = 'complete';
                complianceState.cmsInspectionCycle = null;
            } else if (complianceState.capApplicationSubmittedDay !== null) {
                complianceState.capInspectionStatus = 'complete';
            }
        }
        function resolveDeficiency(deficiencyId) {
            const deficiency = complianceState.deficiencies.find(item => item.id === deficiencyId);
            if (!deficiency) return;
            const fineAmount = deficiency.nonMonetary ? 0 : (Number(deficiency.fine) || 0);
            if (fineAmount > 0 && currentBudget < fineAmount) { alert('Insufficient funds for this corrective action.'); return; }
            if (fineAmount > 0) currentBudget -= fineAmount;
            complianceState.permanentActions.push(deficiency.action);
            complianceState.deficiencies = complianceState.deficiencies.filter(item => item.id !== deficiencyId);
            if (!complianceState.deficiencies.length) {
                if (complianceState.capInspectionStatus === 'poc') complianceState.agency = 'CAP';
                else if (complianceState.cmsInspectionStatus === 'poc') complianceState.agency = 'CMS';
                awardGoldCertificate();
            }
            renderComplianceModal(); updateUI();
        }
        function renderComplianceModal() {
            if (!complianceContent) return;
            if (!complianceState.certificate) {
                complianceContent.innerHTML = `
                    <div class="compliance-section registration-intro"><span class="cap-form-kicker">Step 1 · Form CMS-116</span><h3>CLIA Laboratory Application</h3><p class="devtools-note">File Form CMS-116 on Day 1. Laboratories performing only CLIA-waived testing begin with a <strong>Certificate of Waiver ($${gameConfig.waiverFee})</strong>, and can upgrade to Moderate or High Complexity ($${gameConfig.registrationFee.toLocaleString()}) whenever ready to add non-waived instruments.</p></div>
                    <div class="compliance-section"><h3>Laboratory Complexity</h3><p class="devtools-note">Choose the complexity level for testing performed by this laboratory.</p>
                        <div class="compliance-grid">
                            <label class="compliance-choice"><input type="radio" name="lab-complexity" value="waived" checked onchange="onRegistrationComplexityChange()"><strong>Waived · $${gameConfig.waiverFee}</strong><span>Issues a Certificate of Waiver covering all CLIA-waived tests and instruments. Follow manufacturer instructions for use (IFU) with no routine CMS/CAP survey.</span></label>
                            <label class="compliance-choice"><input type="radio" name="lab-complexity" value="ppm" onchange="onRegistrationComplexityChange()"><strong>PPM (Provider-Performed Microscopy) · $${gameConfig.ppmFee}</strong><span>Moderate-complexity subcategory (42 CFR §493.19) for clinician offices: covers waived tests plus 9 provider-only microscopic exams (e.g., wet mounts, KOH, urine sediment). Valid 2 years with no routine survey, but restricted to MD/DO/DPM/NP/PA/CNM providers during patient visits — does not authorize automated moderate-complexity lab analyzers.</span></label>
                            <label class="compliance-choice"><input type="radio" name="lab-complexity" value="moderate" onchange="onRegistrationComplexityChange()"><strong>Moderate · $${gameConfig.registrationFee.toLocaleString()}</strong><span>Issues a Certificate of Registration covering waived and moderate-complexity instruments (requires qualified testing staff, verification, QC, PT, SOP, and LIS verification).</span></label>
                            <label class="compliance-choice"><input type="radio" name="lab-complexity" value="high" onchange="onRegistrationComplexityChange()"><strong>High · $${gameConfig.registrationFee.toLocaleString()}</strong><span>Covers waived, moderate-, and high-complexity testing including in-house manual differentials (requires qualified high-complexity MLS staffing).</span></label>
                        </div>
                    </div>
                    <div class="compliance-section" id="registration-pathway-section" hidden><h3>Certificate Pathway</h3><p class="devtools-note">Choose the inspection pathway you plan to pursue after initial registration.</p>
                        <div class="compliance-grid certificate-path-grid">
                            <label class="compliance-choice"><input type="radio" name="certificate-path" value="cms"><strong>CMS Certificate of Compliance</strong><span>State Agency on-site survey (90–180d window, announced ≤14d prior), Form CMS-2567 with 10-calendar-day response deadline, and 2-year biennial recertification.</span></label>
                            <label class="compliance-choice"><input type="radio" name="certificate-path" value="cap" checked><strong>CAP Laboratory Accreditation</strong><span>Submit formal CAP application within 11 months (330 days) of registration; announced initial inspection occurs 90 days after CAP application submission, with non-monetary 30-day Plans of Correction.</span></label>
                        </div>
                    </div>
                    <div class="cap-form-actions"><button class="compliance-action" id="registration-submit-btn" onclick="submitRegistration()">Submit CMS-116 (Certificate of Waiver) · $${gameConfig.waiverFee}</button></div>`;
                return;
            }
            const isCmsPath = complianceState.certificationPath === 'cms';
            const renderFindingButtons = item => {
                if (item.id === 'no-nonwaived-testing') {
                    return `<div style="display:flex; flex-direction:column; gap:6px;"><button class="compliance-action" onclick="downgradeToCertificateOfWaiver()">Downgrade to Waiver ($0)</button><button class="quiz-back-btn" onclick="${isCmsPath ? 'deferCmsForNonWaivedSetup()' : 'deferCapForNonWaivedSetup()'}">Defer &amp; Add Non-Waived Lab</button></div>`;
                }
                if (item.id === 'complexity-mismatch') {
                    return `<div style="display:flex; flex-direction:column; gap:6px;"><button class="compliance-action" onclick="amendComplexityToModerate()">Amend to Moderate ($0)</button><button class="quiz-back-btn" ${!hasQualifiedHighComplexityStaff() ? 'disabled' : ''} onclick="enableHighComplexityFromPoc()">${hasQualifiedHighComplexityStaff() ? 'Enable Manual Diffs (High)' : 'Hire MLS for High'}</button></div>`;
                }
                if (isCmsPath) {
                    const cmsBtnLabel = item.severityLevel === 'condition' ? 'Submit Credible AOC' : 'Submit CMS-2567 PoC';
                    return `<button class="compliance-action ${item.fine ? 'danger' : ''}" onclick="resolveDeficiency('${item.id}')">${cmsBtnLabel}</button>`;
                }
                return `<button class="compliance-action ${item.nonMonetary || !item.fine ? '' : 'danger'}" onclick="resolveDeficiency('${item.id}')">${item.nonMonetary || !item.fine ? 'Submit CAP Response' : 'Resolve'}</button>`;
            };
            const isWithheld = complianceState.capInspectionStatus === 'withheld' || complianceState.cmsInspectionStatus === 'withheld';
            const findingsHeading = isWithheld
                ? (isCmsPath ? 'Certificate of Compliance Withheld — Required Action' : 'Accreditation Withheld — Required Action')
                : (isCmsPath
                    ? `Form CMS-2567 Response (42 CFR §493.1816) <strong>${complianceState.pocTimer ?? 0} calendar days</strong>`
                    : `Plan of Correction <strong>${complianceState.pocTimer ?? 0} days</strong>`);
            const findings = complianceState.deficiencies.length ? `<div class="compliance-section"><h3>${findingsHeading}</h3>${complianceState.deficiencies.map(item => {
                const cmsTags = isCmsPath
                    ? `<div style="margin-bottom:4px;">${item.severityLevel ? `<span class="cms-level-badge ${item.severityLevel === 'condition' ? 'condition' : 'standard'}" style="margin-left:0;">${item.severityLevel === 'condition' ? 'Condition-Level · Credible AOC' : 'Standard-Level · Written PoC'}</span>` : ''}${item.cfr ? `<span class="cms-cfr-tag">${item.cfr}</span>` : ''}</div>`
                    : '';
                const fineText = item.blocksAccreditation
                    ? (isCmsPath ? 'Certificate of Compliance cannot be awarded without active non-waived testing' : 'Accreditation cannot be awarded without active non-waived testing')
                    : item.nonMonetary || !item.fine
                        ? (isCmsPath ? 'Administrative CMS-116 amendment required' : 'Non-monetary CAP deficiency · Submit documented Plan of Correction')
                        : `Subpart R penalty/remediation: $${item.fine.toLocaleString()}`;
                return `<div class="compliance-finding"><div>${cmsTags}<p>${item.text}</p><span class="compliance-fine">${fineText} | Preventive action: ${item.action}</span></div>${renderFindingButtons(item)}</div>`;
            }).join('')}</div>` : '';
            let upgradeSection = '';
            if (complianceState.complexity === 'waived' || complianceState.complexity === 'ppm') {
                const isPpm = complianceState.complexity === 'ppm';
                upgradeSection = `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">Scale Your Laboratory</span><h3>Upgrade to Moderate or High Complexity</h3><p class="devtools-note">${isPpm ? 'PPM only authorizes waived tests and 9 provider-performed office microscopy exams — not automated non-waived lab analyzers. ' : ''}File an updated CMS-116 ($${gameConfig.registrationFee.toLocaleString()}) when you are ready to acquire moderate- or high-complexity instruments and pursue CMS Compliance or CAP Accreditation.</p><button class="compliance-action" onclick="openComplexityUpgradeForm()">Upgrade CLIA Complexity · $${gameConfig.registrationFee.toLocaleString()}</button></div>`;
            } else if (complianceState.complexity === 'moderate') {
                upgradeSection = `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">High Complexity Option</span><h3>Add In-House Manual Differentials</h3><p class="devtools-note">Upgrade to High Complexity ($${gameConfig.highComplexityUpgradeFee}, requires an MLS on staff) to perform microscopic manual differentials in-house and slash abnormal send-out losses to 1–2%.</p><button class="compliance-action" ${!hasQualifiedHighComplexityStaff() ? 'disabled' : ''} onclick="upgradeModerateToHighComplexity()">${hasQualifiedHighComplexityStaff() ? `Upgrade to High Complexity · $${gameConfig.highComplexityUpgradeFee}` : 'Hire an MLS First'}</button></div>`;
            }
            let capApplicationSection = '';
            if (complianceState.certificationPath === 'cap') {
                const capDaysRemaining = Math.max(0, (complianceState.capApplicationDeadlineDay ?? currentDay) - currentDay);
                if (complianceState.capInspectionStatus === 'window-open') {
                    const daysToInitialInspection = Math.max(0, (complianceState.capInspectionScheduledDay ?? currentDay) - currentDay);
                    capApplicationSection = `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">CAP Application Submitted · ${complianceState.capNumber || 'Number pending'} · 90-Day Initial Window</span><h3>Initial Inspection Announced: In ${daysToInitialInspection} day${daysToInitialInspection === 1 ? '' : 's'} (Day ${complianceState.capInspectionScheduledDay})</h3><p class="devtools-note">As soon as your 90-day initial accreditation window opened, the CAP team leader coordinated and announced your exact inspection date: <strong>Day ${complianceState.capInspectionScheduledDay}</strong> (${daysToInitialInspection} day${daysToInitialInspection === 1 ? '' : 's'} remaining).</p></div>`;
                } else if (complianceState.capInspectionStatus === 'reinspection-window') {
                    const timeline = getCapReinspectionTimeline();
                    capApplicationSection = timeline?.announced
                        ? `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">CAP Reaccreditation · Advance Notice Issued (≤14 Calendar Days)</span><h3>Reaccreditation Announced: In ${timeline.daysToScheduled} day${timeline.daysToScheduled === 1 ? '' : 's'} (Day ${timeline.scheduledDay})</h3><p class="devtools-note">${timeline.text} Ensure all QC, PT, SOP, LIS, and 6-element competency records are audit-ready.</p></div>`
                        : `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">CAP Reaccreditation · 90-Day Window Open</span><h3>Reaccreditation Window: Active (${complianceState.capReinspectionWindowDaysRemaining}d until due date)</h3><p class="devtools-note">Your 90-day biennial reaccreditation window is open. The CAP inspection team will announce your exact inspection date with <strong>up to 14 calendar days' notice</strong> (complaint and follow-up inspections remain unannounced).</p></div>`;
                } else if (complianceState.capInspectionStatus === 'results-ready' && complianceState.capInspectionCycle === 'reaccreditation') {
                    capApplicationSection = `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">CAP reaccreditation</span><h3>Inspection results are ready</h3><p class="devtools-note">Review the reaccreditation inspection results to continue.</p></div>`;
                } else if (complianceState.capInspectionStatus === 'withheld') {
                    capApplicationSection = `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">CAP accreditation withheld</span><h3>No active non-waived testing to inspect</h3><p class="devtools-note">CAP cannot award accreditation to a waived-only laboratory. Downgrade to a Certificate of Waiver (if only performing waived testing) or defer CAP and reapply once you have verified non-waived testing Online.</p><div class="cap-form-actions"><button class="compliance-action" onclick="downgradeToCertificateOfWaiver()">Downgrade to Certificate of Waiver ($0)</button><button class="quiz-back-btn" onclick="deferCapForNonWaivedSetup()">Defer &amp; Reapply Later</button></div></div>`;
                } else if (complianceState.capInspectionStatus === 'poc') {
                    capApplicationSection = `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">CAP inspection</span><h3>Plan of Correction in progress</h3><p class="devtools-note">Resolve non-monetary findings within ${complianceState.pocTimer} days.</p></div>`;
                } else if (complianceState.capInspectionStatus === 'complete') {
                    const timeline = getCapReinspectionTimeline();
                    capApplicationSection = `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">CAP accreditation</span><h3>Accreditation active</h3><p class="devtools-note">${timeline?.text || 'The CAP inspection was completed successfully.'}. Biennial CAP reaccreditation repeats every two years (90-day window opening prior to the due date, announced with up to 14 calendar days' notice).</p></div>`;
                } else if (capDaysRemaining > 0) {
                    capApplicationSection = `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">Step 2 · Formal CAP Application (11-Month CLIA Window)</span><h3>Apply for CAP accreditation</h3><p class="devtools-note">You have <strong>${capDaysRemaining} day${capDaysRemaining === 1 ? '' : 's'}</strong> remaining (11 months from registration under 42 CFR §493.61) to submit your formal CAP application. Submitting opens your <strong>90-day initial inspection window</strong> and the CAP team immediately announces your exact inspection date.</p><button class="compliance-action" onclick="openCapApplicationForm()">Open CAP Application</button></div>`;
                } else {
                    capApplicationSection = `<div class="compliance-section cap-status-section"><span class="cap-form-kicker">CAP application period ended</span><h3>Application deadline passed</h3><p class="devtools-note">The formal CAP application must be submitted within 11 months (330 days) after CLIA registration.</p></div>`;
                }
            } else if (complianceState.certificationPath === 'cms') {
                if (complianceState.cmsInspectionStatus === 'window-open') {
                    const daysToSurvey = Math.max(0, (complianceState.cmsInspectionScheduledDay ?? currentDay) - currentDay);
                    const isAnnounced = daysToSurvey <= 14;
                    capApplicationSection = `<div class="compliance-section cap-status-section cms-status-section"><span class="cap-form-kicker">CMS State Agency Survey · ${complianceState.cmsApplication?.volumeSchedule || '42 CFR §493.1777'}</span><h3>${isAnnounced ? `Announced Initial Survey · Day ${complianceState.cmsInspectionScheduledDay}` : 'Initial State Agency Survey Window Open'}</h3><p class="devtools-note">${isAnnounced ? `Your 14-day advance notice has been issued — the State Agency surveyor arrives in <strong>${daysToSurvey} day${daysToSurvey === 1 ? '' : 's'}</strong> (Day ${complianceState.cmsInspectionScheduledDay}).` : 'Your Form CMS-116 testing profile is on file with the State Survey Agency. Under 42 CFR §493.1777, your initial on-site survey occurs within 90–180 days with up to <strong>14 days advance notice</strong>.'}</p></div>`;
                } else if (complianceState.cmsInspectionStatus === 'reinspection-window') {
                    const timeline = getCmsReinspectionTimeline();
                    capApplicationSection = `<div class="compliance-section cap-status-section cms-status-section"><span class="cap-form-kicker">CMS Biennial Recertification · 42 CFR §493.1777</span><h3>${timeline?.announced ? `Announced Biennial Survey · Day ${complianceState.cmsReinspectionScheduledDay}` : 'Biennial Recertification Window Open'}</h3><p class="devtools-note">${timeline?.text || 'Your biennial State Agency recertification survey window is open.'}</p></div>`;
                } else if (complianceState.cmsInspectionStatus === 'results-ready') {
                    capApplicationSection = `<div class="compliance-section cap-status-section cms-status-section"><span class="cap-form-kicker">CMS State Agency Survey</span><h3>Form CMS-2567 Results Ready</h3><p class="devtools-note">Your CLIA compliance survey has concluded. Open your simulated Form CMS-2567 results to continue.</p><button class="compliance-action" onclick="showCmsInspectionResults()">Review Survey Results (CMS-2567)</button></div>`;
                } else if (complianceState.cmsInspectionStatus === 'withheld') {
                    capApplicationSection = `<div class="compliance-section cap-status-section cms-status-section"><span class="cap-form-kicker">CMS Compliance Withheld</span><h3>No active non-waived testing to survey</h3><p class="devtools-note">CMS cannot award a Certificate of Compliance without active non-waived testing Online. Downgrade to a Certificate of Waiver (for waived-only testing) or defer and resubmit once verified non-waived testing is Online.</p><div class="cap-form-actions"><button class="compliance-action" onclick="downgradeToCertificateOfWaiver()">Downgrade to Certificate of Waiver ($0)</button><button class="quiz-back-btn" onclick="deferCmsForNonWaivedSetup()">Defer &amp; Reschedule Later</button></div></div>`;
                } else if (complianceState.cmsInspectionStatus === 'poc') {
                    capApplicationSection = `<div class="compliance-section cap-status-section cms-status-section"><span class="cap-form-kicker">Form CMS-2567 · 42 CFR §493.1816</span><h3>10-Day Plan of Correction / Credible AOC In Progress</h3><p class="devtools-note">Submit acceptable corrective responses for all Form CMS-2567 citations within <strong>${complianceState.pocTimer ?? 0} calendar days</strong> to earn/maintain your Certificate of Compliance and avoid Subpart R sanctions.</p></div>`;
                } else if (complianceState.cmsInspectionStatus === 'complete') {
                    const timeline = getCmsReinspectionTimeline();
                    capApplicationSection = `<div class="compliance-section cap-status-section cms-status-section"><span class="cap-form-kicker">CMS Certificate of Compliance · ${complianceState.cmsApplication?.volumeSchedule || '42 CFR Part 493'}</span><h3>Compliance Certificate Active</h3><p class="devtools-note">${timeline?.text || 'Your CMS compliance survey was completed successfully.'}. Under 42 CFR §493.1777, biennial State Agency recertification surveys repeat every two years (announced up to 14 days prior).</p></div>`;
                } else {
                    capApplicationSection = `<div class="compliance-section cap-status-section cms-status-section"><span class="cap-form-kicker">Next step · 42 CFR §493.1777</span><h3>Submit CMS / State Agency Survey Profile</h3><p class="devtools-note">Your CLIA Certificate of Registration allows testing while awaiting your initial State Agency survey (within 90 days–12 months). Submit your Form CMS-116 facility &amp; volume profile once ready to enter the initial survey queue.</p><button class="compliance-action" onclick="openCmsApplicationForm()">Open CMS Survey Profile</button></div>`;
                }
            } else if (complianceState.certificationPath === 'ppm') {
                const ppmTimeline = getPpmTimeline();
                if (ppmTimeline) {
                    const verifStatusText = ppmTimeline.verificationOverdue
                        ? `Overdue by ${Math.abs(ppmTimeline.daysUntilVerification)} day${Math.abs(ppmTimeline.daysUntilVerification) === 1 ? '' : 's'} (was due Day ${ppmTimeline.nextVerificationDueDay})`
                        : ppmTimeline.daysUntilVerification <= 0
                            ? 'Due today'
                            : `Due in ${ppmTimeline.daysUntilVerification} day${ppmTimeline.daysUntilVerification === 1 ? '' : 's'} (Day ${ppmTimeline.nextVerificationDueDay})`;
                    const renewalStatusText = ppmTimeline.expired
                        ? `Expired on Day ${ppmTimeline.expiresDay} — testing suspended until renewed`
                        : ppmTimeline.renewalUrgent
                            ? `Final 30-day window · ${ppmTimeline.daysUntilExpiry} day${ppmTimeline.daysUntilExpiry === 1 ? '' : 's'} until expiration (Day ${ppmTimeline.expiresDay})`
                            : ppmTimeline.renewalWindowOpen
                                ? `Renewal coupon issued · ${ppmTimeline.daysUntilExpiry} days remaining (pay at least 30d before Day ${ppmTimeline.expiresDay})`
                                : `Renewal coupon opens Day ${ppmTimeline.renewalWindowStartDay} (180d before Day ${ppmTimeline.expiresDay} expiry)`;
                    const ppmActions = [];
                    if (ppmTimeline.verificationDue || ppmTimeline.verificationOverdue) {
                        ppmActions.push(`<button class="compliance-action" onclick="completePpmSemiAnnualVerification()">Document Semi-Annual Accuracy Check</button>`);
                    }
                    if (ppmTimeline.renewalWindowOpen || ppmTimeline.expired) {
                        ppmActions.push(`<button class="compliance-action" ${currentBudget < gameConfig.ppmFee ? 'disabled' : ''} onclick="renewPpmCertificate()">${currentBudget >= gameConfig.ppmFee ? `Renew PPM Certificate · $${gameConfig.ppmFee}` : `Need $${gameConfig.ppmFee} to Renew`}</button>`);
                    }
                    capApplicationSection = `
                        <div class="compliance-section cap-status-section ppm-status-section">
                            <span class="cap-form-kicker">Provider-Performed Microscopy · 42 CFR §493.19 &amp; §493.47</span>
                            <h3>${ppmTimeline.expired ? 'PPM Certificate Expired' : 'Certificate for PPM Procedures Active'}</h3>
                            <p class="devtools-note"><strong>Medical Laboratory Limitation:</strong> PPM is a moderate-complexity subcategory built for physician offices and clinics — the 9 approved microscopic exams (wet mounts, KOH preps, pinworm, fern test, post-coital exam, urine sediment, nasal eosinophils, fecal leukocytes, qualitative semen analysis) must be performed personally by an MD, DO, DPM, NP, PA, or CNM during a patient visit. <strong>MLAs, MLTs, and MLSs cannot perform PPM exams</strong>, and automated non-waived analyzers require upgrading to a Moderate/High Registration.</p>
                            <div class="ppm-timeline-list">
                                <div class="ppm-timeline-row"><span>Routine Survey (42 CFR §493.1775)</span><strong>Exempt · Complaint / ~2% random sample only</strong></div>
                                <div class="ppm-timeline-row"><span>Semi-Annual Accuracy Check (§493.1236)</span><strong>${verifStatusText}</strong></div>
                                <div class="ppm-timeline-row"><span>Biennial Renewal (2-yr / 730d cycle)</span><strong>${renewalStatusText}</strong></div>
                            </div>
                            ${ppmActions.length ? `<div class="cap-form-actions" style="justify-content:flex-start; margin-top:10px;">${ppmActions.join('')}</div>` : ''}
                        </div>`;
                }
            }
                const cert = complianceState.certificate;
                const isGoldCert = cert.grade === 'gold';
                const isCapCert = isGoldCert && complianceState.agency === 'CAP';
                const isCmsGoldCert = isGoldCert && complianceState.agency !== 'CAP';
                const certThemeClass = cert.grade === 'waiver'
                    ? 'cert-theme-waiver'
                    : cert.grade === 'ppm'
                        ? 'cert-theme-ppm'
                        : isCapCert
                            ? 'cert-theme-cap'
                            : isCmsGoldCert
                                ? 'cert-theme-cms'
                                : 'cert-theme-registration';
                const certSealCode = cert.grade === 'waiver'
                    ? 'COW'
                    : cert.grade === 'ppm'
                        ? 'PPM'
                        : cert.grade === 'registration'
                            ? 'REG'
                            : isCapCert
                                ? 'CAP'
                                : 'CMS';
                const certAuthorityLine = cert.grade === 'waiver'
                    ? 'CLIA · Certificate Status'
                    : cert.grade === 'ppm'
                        ? 'CMS · CLIA Provider-Performed Microscopy'
                        : isCapCert
                            ? 'College of American Pathologists · CLIA Deemed'
                            : isCmsGoldCert
                                ? 'CMS · CLIA Compliance Program'
                                : 'CMS · CLIA Registration';
                const complexityDisplay = complianceState.complexity === 'high'
                    ? `High Complexity${complianceState.manualDiffEnabled ? ' · Manual Diffs Active' : ''}`
                    : complianceState.complexity === 'moderate'
                        ? 'Moderate Complexity'
                        : complianceState.complexity === 'ppm'
                            ? 'PPM · Moderate Subcategory'
                            : 'CLIA-Waived';
                const daysValid = Number.isFinite(cert.expiresDay) ? Math.max(0, cert.expiresDay - currentDay) : null;
                const validityText = daysValid === null ? 'Active' : daysValid > 0 ? `${daysValid} days remaining` : 'Expired';
                const ppmTimelineForCard = getPpmTimeline();
                const milestoneText = complianceState.pocTimer !== null
                    ? `${isCmsPath ? 'CMS-2567' : 'POC'} · ${complianceState.pocTimer}d left`
                    : isCapCert
                        ? (getCapReinspectionTimeline()?.shortText || 'CAP Accredited')
                        : isCmsGoldCert
                            ? (getCmsReinspectionTimeline()?.shortText || 'CMS Certified')
                            : cert.grade === 'waiver'
                                ? 'No routine survey'
                                : cert.grade === 'ppm'
                                    ? (ppmTimelineForCard?.expired
                                        ? 'Expired · Renew'
                                        : ppmTimelineForCard?.renewalWindowOpen
                                            ? `Renewal · ${ppmTimelineForCard.daysUntilExpiry}d left`
                                            : 'No routine survey')
                                    : complianceState.certificationPath === 'cap'
                                        ? (Number.isFinite(complianceState.capApplicationSubmittedDay) && Number.isFinite(complianceState.capInspectionScheduledDay)
                                            ? `In ${Math.max(0, complianceState.capInspectionScheduledDay - currentDay)}d (Day ${complianceState.capInspectionScheduledDay})`
                                            : 'CAP app. pending')
                                        : (Number.isFinite(complianceState.cmsApplicationSubmittedDay)
                                            ? 'CMS survey window'
                                            : 'CMS profile pending');

                const certificateGraphicCard = `
                    <aside class="compliance-cert-frame ${certThemeClass}" aria-label="Certificate Status">
                        <div class="compliance-cert-inner">
                            <div class="compliance-cert-corner tl"></div>
                            <div class="compliance-cert-corner tr"></div>
                            <div class="compliance-cert-corner bl"></div>
                            <div class="compliance-cert-corner br"></div>
                            <div class="compliance-cert-eyebrow">${certAuthorityLine}</div>
                            <div class="compliance-cert-title">${cert.title}</div>
                            <div class="compliance-cert-complexity-pill">${complexityDisplay}</div>
                            <div class="compliance-cert-divider"></div>
                            <div class="compliance-cert-details">
                                <div class="compliance-cert-field">
                                    <span>CLIA ID</span>
                                    <strong>${complianceState.cliaId || 'Pending'}</strong>
                                </div>
                                <div class="compliance-cert-field">
                                    <span>${complianceState.capNumber ? 'CAP Number' : 'Agency'}</span>
                                    <strong>${complianceState.capNumber || complianceState.agency || 'CMS'}</strong>
                                </div>
                                <div class="compliance-cert-field">
                                    <span>Validity</span>
                                    <strong>${validityText}</strong>
                                </div>
                                <div class="compliance-cert-field">
                                    <span>Status</span>
                                    <strong>${milestoneText}</strong>
                                </div>
                            </div>
                            <div class="compliance-cert-seal" aria-hidden="true">
                                <svg viewBox="0 0 64 64" width="54" height="54" xmlns="http://www.w3.org/2000/svg">
                                    <polygon points="32,3 38,11 48,8 50,18 60,21 56,31 61,40 52,45 52,55 42,54 36,62 28,56 18,60 16,50 6,47 10,37 5,28 14,23 14,13 24,14" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2"/>
                                    <circle cx="32" cy="32" r="19" fill="#0f172a" stroke="currentColor" stroke-width="2"/>
                                    <circle cx="32" cy="32" r="15" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2" opacity="0.7"/>
                                    <text x="32" y="36" text-anchor="middle" font-size="11" font-weight="900" letter-spacing="1" fill="currentColor">${certSealCode}</text>
                                </svg>
                            </div>
                        </div>
                    </aside>`;

                const topLeftSection = capApplicationSection || upgradeSection;
                const bottomUpgradeSection = capApplicationSection ? upgradeSection : '';
                const hasPendingCapApp = complianceState.certificationPath === 'cap' && Number.isFinite(complianceState.capApplicationSubmittedDay) && !isGoldCert;
                const hasPendingCmsApp = complianceState.certificationPath === 'cms' && Number.isFinite(complianceState.cmsApplicationSubmittedDay) && !isGoldCert;
                const cancelAppButton = hasPendingCapApp
                    ? `<button type="button" class="compliance-cancel-btn secondary" onclick="cancelPendingComplianceApplication()">Withdraw CAP Application</button>`
                    : hasPendingCmsApp
                        ? `<button type="button" class="compliance-cancel-btn secondary" onclick="cancelPendingComplianceApplication()">Withdraw CMS Survey Profile</button>`
                        : '';
                const cancelRegLabel = cert.grade === 'registration'
                    ? 'Cancel CLIA Registration'
                    : cert.grade === 'waiver'
                        ? 'Cancel Certificate of Waiver'
                        : cert.grade === 'ppm'
                            ? 'Cancel Certificate for PPM'
                            : `Cancel ${cert.title}`;
                const cancelSection = `
                    <div class="compliance-section compliance-cancel-section">
                        <div>
                            <h3>Cancel Registration or Application</h3>
                            <p class="devtools-note" style="margin:0;">Withdraw a pending CAP/CMS application or cancel your current CLIA certificate to re-file Form CMS-116 from scratch. Cancelling your CLIA certificate takes all instruments Offline (previously paid fees are non-refundable).</p>
                        </div>
                        <div class="compliance-cancel-actions">
                            ${cancelAppButton}
                            <button type="button" class="compliance-cancel-btn" onclick="cancelCurrentRegistration()">${cancelRegLabel}</button>
                        </div>
                    </div>`;

            complianceContent.innerHTML = `
                <div class="compliance-hero-grid">
                    <div class="compliance-hero-left">${topLeftSection}</div>
                    ${certificateGraphicCard}
                </div>
                ${findings}
                ${bottomUpgradeSection}
                <div class="compliance-section"><h3>Audit Record</h3><p class="devtools-note">Permanent preventive actions: ${complianceState.permanentActions.length ? complianceState.permanentActions.join(' | ') : 'None recorded'}</p><p class="devtools-note">Patient testing: ${complianceState.testingDisabled ? 'DISABLED until compliance is restored' : 'Enabled'}</p><p class="compliance-disclaimer-note">Educational simulation only — not affiliated with, endorsed by, or sponsored by CMS or the College of American Pathologists (CAP).</p></div>
                ${cancelSection}`;
        }

        function getInstrumentDepartmentId(inst) {
            const cat = getCatalogItem(inst?.catalogId);
            return cat?.department || 'hematology';
        }
        function getActiveRosterDeptComplexity(deptId) {
            const current = activeRosterDeptComplexity[deptId];
            return COMPLEXITY_TIERS.some(t => t.id === current) ? current : 'waived';
        }
        function selectRosterDepartment(deptId) {
            if (!CORE_LAB_DEPARTMENTS.some(d => d.id === deptId)) return;
            activeRosterDepartment = deptId;
            const deptInsts = ownedInstruments.filter(inst => getInstrumentDepartmentId(inst) === deptId);
            const currentTier = getActiveRosterDeptComplexity(deptId);
            const hasInCurrentTier = deptInsts.some(inst => getInstrumentComplexityMeta(inst).id === currentTier);
            if (!hasInCurrentTier && deptInsts.length > 0) {
                const firstPopulatedTier = COMPLEXITY_TIERS.find(t => deptInsts.some(inst => getInstrumentComplexityMeta(inst).id === t.id));
                if (firstPopulatedTier) activeRosterDeptComplexity[deptId] = firstPopulatedTier.id;
            }
            populateRoster();
        }
        function selectRosterDeptComplexity(deptId, tierId) {
            if (!CORE_LAB_DEPARTMENTS.some(d => d.id === deptId) || !COMPLEXITY_TIERS.some(t => t.id === tierId)) return;
            activeRosterDepartment = deptId;
            activeRosterDeptComplexity[deptId] = tierId;
            populateRoster();
        }
        /** --- ROSTER & VERIFICATION SCREEN --- */
        function openRoster() {
            if (activeInstrument) return;
            if (ownedInstruments.length > 0) {
                const currentDeptInsts = ownedInstruments.filter(inst => getInstrumentDepartmentId(inst) === activeRosterDepartment);
                const currentTier = getActiveRosterDeptComplexity(activeRosterDepartment);
                const hasInCurrentSlot = currentDeptInsts.some(inst => getInstrumentComplexityMeta(inst).id === currentTier);
                if (!hasInCurrentSlot) {
                    if (currentDeptInsts.length > 0) {
                        const firstTier = COMPLEXITY_TIERS.find(t => currentDeptInsts.some(inst => getInstrumentComplexityMeta(inst).id === t.id));
                        if (firstTier) activeRosterDeptComplexity[activeRosterDepartment] = firstTier.id;
                    } else {
                        const firstDept = CORE_LAB_DEPARTMENTS.find(d => ownedInstruments.some(inst => getInstrumentDepartmentId(inst) === d.id));
                        if (firstDept) {
                            activeRosterDepartment = firstDept.id;
                            const firstDeptInsts = ownedInstruments.filter(inst => getInstrumentDepartmentId(inst) === firstDept.id);
                            const firstTier = COMPLEXITY_TIERS.find(t => firstDeptInsts.some(inst => getInstrumentComplexityMeta(inst).id === t.id));
                            if (firstTier) activeRosterDeptComplexity[firstDept.id] = firstTier.id;
                        }
                    }
                }
            }
            populateRoster();
            rosterModal.style.display = 'flex';
        }
        function closeRoster() { rosterModal.style.display = 'none'; }
        function openPersonnelModal() {
            if (activeInstrument) return;
            activePersonnelFolder = 'existing';
            delegationFeedback = null;
            renderPersonnelModal();
            document.getElementById('personnel-modal').style.display = 'flex';
        }
        function closePersonnelModal() { document.getElementById('personnel-modal').style.display = 'none'; }
        function openPersonnelFolder(folder) {
            activePersonnelFolder = folder;
            renderPersonnelModal();
        }
        function hirePersonnel(roleId) {
            const role = personnelRoles.find(item => item.id === roleId);
            if (!role || role.playerRole || currentDay < role.unlockDay) return;
            const usedNames = new Set(personnel.map(m => m.name).filter(Boolean));
            const personas = ensureStatChatPersonas();
            if (personas.clinician_hematology?.fullName) usedNames.add(personas.clinician_hematology.fullName);
            if (personas.vendor_diagnostics?.fullName) usedNames.add(personas.vendor_diagnostics.fullName);
            const identity = generateStaffIdentity(role.id, usedNames);
            personnel.push({
                id: `staff_${personnelIdCounter++}`,
                roleId: role.id,
                name: identity.name,
                avatar: identity.avatar,
                title: role.title,
                salary: role.salary,
                annualSalary: role.annualSalary,
                hiredDay: currentDay,
                priorExperienceYears: role.baseExperienceYears ?? 1,
                assignedInstrumentId: null,
                training: {},
                competencies: {},
                delegatedSupervisor: false,
                delegatedDay: null
            });
            recordTurnEvent({ category: 'event', severity: 'info', title: `Staff Hired: ${identity.name} (${getPersonnelShortLabel({ roleId: role.id, title: role.title })})`, detail: `Hired ${identity.name} as ${role.title} ($${role.salary.toFixed(2)}/day).` });
            renderPersonnelFloorDock();
            renderPersonnelModal();
            updateUI();
            scheduleGameSave();
        }
        function getAllDelegationCandidates() {
            const directorRole = personnelRoles.find(role => role.playerRole);
            return [
                {
                    id: 'player-medical-director',
                    roleId: directorRole.id,
                    title: directorRole.title,
                    salary: 0,
                    hiredDay: 1,
                    priorExperienceYears: directorRole.baseExperienceYears ?? 10,
                    playerRole: true
                },
                ...personnel
            ];
        }
        function getStaffExperienceYears(member) {
            const role = personnelRoles.find(r => r.id === member?.roleId);
            const base = Number.isFinite(member?.priorExperienceYears)
                ? member.priorExperienceYears
                : (role?.baseExperienceYears ?? 0);
            if (!member || member.playerRole) return base;
            const inGameYears = Math.max(0, (currentDay - (member.hiredDay ?? 1)) / 365);
            return Math.round((base + inGameYears) * 10) / 10;
        }
        function evaluateDelegationQualification(member, positionId) {
            if (!member) return { qualified: false, requiresWrittenPermission: false, reason: 'No staff member selected.' };
            const role = personnelRoles.find(r => r.id === member.roleId);
            const exp = getStaffExperienceYears(member);
            const degreeLabel = role?.degree || 'Unknown degree';
            const isDirector = Boolean(member.playerRole || role?.degreeLevel === 'md');

            if (positionId === 'lab_director') {
                return {
                    qualified: false,
                    requiresWrittenPermission: false,
                    reason: 'Laboratory Director duties (ultimate legal accountability, new/revised SOP approval, IQCP sign-off, authorizing delegations, and semi-annual on-site visits) cannot be delegated under 42 CFR §493.1407 / §493.1445.'
                };
            }
            if (isDirector) {
                return {
                    qualified: true,
                    requiresWrittenPermission: false,
                    reason: 'Medical Director (MD/DO) meets all CLIA qualifications inherently — no written delegation permission is needed to fulfill this role yourself.'
                };
            }
            if (positionId === 'clinical_consultant') {
                return {
                    qualified: false,
                    requiresWrittenPermission: true,
                    reason: `${member.title} (${degreeLabel}) cannot serve as Clinical Consultant: 42 CFR §493.1417 / §493.1455 requires an MD, DO, DPM, or board-certified doctoral scientist.`
                };
            }
            if (!role?.clinicalLabScience || !role?.nonwaivedExperience) {
                return {
                    qualified: false,
                    requiresWrittenPermission: true,
                    reason: `${member.title} (${degreeLabel}) is not eligible: CLIA supervisory delegations require qualifying clinical laboratory science credentials and nonwaived testing experience (MLAs and IT/LIS-only degrees do not qualify).`
                };
            }
            if (positionId === 'technical_consultant') {
                if (role.degreeLevel === 'bachelor' && exp >= 2) {
                    return { qualified: true, requiresWrittenPermission: true, reason: `Qualifies via Bachelor’s (MLS/CLS) + ${exp.toFixed(1)} yrs nonwaived experience (≥ 2 yrs required, 42 CFR §493.1411).` };
                }
                if (role.degreeLevel === 'associate' && exp >= 4) {
                    return { qualified: true, requiresWrittenPermission: true, reason: `Qualifies via Associate Degree (MLT) + ${exp.toFixed(1)} yrs nonwaived experience (≥ 4 yrs required under Dec 2024 CMS-3326-F, 42 CFR §493.1411(b)(5)).` };
                }
                if (role.degreeLevel === 'associate') {
                    return { qualified: false, requiresWrittenPermission: true, reason: `${member.title} (${degreeLabel}, ${exp.toFixed(1)} yrs exp.) does not yet qualify for Technical Consultant: 42 CFR §493.1411(b)(5) requires ≥ 4.0 years of nonwaived experience with an MLT associate degree (${(4 - exp).toFixed(1)} more yrs needed).` };
                }
                return { qualified: false, requiresWrittenPermission: true, reason: `${member.title} (${exp.toFixed(1)} yrs exp.) needs at least 2.0 years of nonwaived experience for Technical Consultant (42 CFR §493.1411).` };
            }
            if (positionId === 'technical_supervisor') {
                if (role.degreeLevel === 'bachelor' && exp >= 4) {
                    return { qualified: true, requiresWrittenPermission: true, reason: `Qualifies via Bachelor’s (MLS/CLS) + ${exp.toFixed(1)} yrs high-complexity experience (≥ 4 yrs required, 42 CFR §493.1449).` };
                }
                if (role.degreeLevel === 'associate') {
                    return { qualified: false, requiresWrittenPermission: true, reason: `${member.title} (${degreeLabel}) cannot serve as High-Complexity Technical Supervisor: 42 CFR §493.1449 requires at least a Bachelor’s degree + 4 years experience (or Master’s/MD/DO/PhD).` };
                }
                return { qualified: false, requiresWrittenPermission: true, reason: `${member.title} (${degreeLabel}, ${exp.toFixed(1)} yrs exp.) does not yet qualify for Technical Supervisor: 42 CFR §493.1449 requires ≥ 4.0 years of high-complexity experience with a Bachelor’s degree (${(4 - exp).toFixed(1)} more yrs needed).` };
            }
            if (positionId === 'general_supervisor') {
                if (role.degreeLevel === 'bachelor' && exp >= 1) {
                    return { qualified: true, requiresWrittenPermission: true, reason: `Qualifies via Bachelor’s (MLS/CLS) + ${exp.toFixed(1)} yrs high-complexity experience (≥ 1 yr required, 42 CFR §493.1461).` };
                }
                if (role.degreeLevel === 'associate' && exp >= 2) {
                    return { qualified: true, requiresWrittenPermission: true, reason: `Qualifies via Associate Degree (MLT) + ${exp.toFixed(1)} yrs high-complexity experience (≥ 2 yrs required, 42 CFR §493.1461(c)(2)).` };
                }
                const needed = role.degreeLevel === 'associate' ? 2 : 1;
                return { qualified: false, requiresWrittenPermission: true, reason: `${member.title} (${degreeLabel}, ${exp.toFixed(1)} yrs exp.) needs at least ${needed}.0 years of high-complexity experience for General Supervisor (42 CFR §493.1461).` };
            }
            if (positionId === 'qc_designee') {
                const qualifiesAsSupervisor = (role.degreeLevel === 'bachelor' && exp >= 1) || (role.degreeLevel === 'associate' && exp >= 2);
                if (qualifiesAsSupervisor) {
                    return { qualified: true, requiresWrittenPermission: true, reason: `Qualifies for written QC troubleshooting & monthly QC review delegation under CLIA/CAP (${degreeLabel}, ${exp.toFixed(1)} yrs exp.).` };
                }
                return { qualified: false, requiresWrittenPermission: true, reason: `${member.title} (${degreeLabel}, ${exp.toFixed(1)} yrs exp.) needs supervisory-level experience (MLS ≥ 1 yr or MLT ≥ 2 yrs) for formal monthly QC review delegation.` };
            }
            return { qualified: false, requiresWrittenPermission: true, reason: 'Does not meet CLIA qualification criteria for this position.' };
        }
        function getMemberDelegatedPositionTitles(memberId) {
            return DELEGATION_POSITIONS
                .filter(pos => !pos.lockedToDirector && delegationState[pos.id]?.assigneeId === memberId && (memberId === 'player-medical-director' || delegationState[pos.id]?.writtenPermission))
                .map(pos => pos.title);
        }
        function syncLegacyDelegationFlags() {
            personnel.forEach(member => {
                const activeRoles = ['technical_consultant', 'technical_supervisor', 'general_supervisor']
                    .filter(posId => delegationState[posId]?.assigneeId === member.id && delegationState[posId]?.writtenPermission);
                member.delegatedSupervisor = activeRoles.length > 0;
                member.delegatedDay = activeRoles.length ? (delegationState[activeRoles[0]]?.issuedDay ?? currentDay) : null;
            });
        }
        function attemptDelegationAssignment(memberId, positionId) {
            const candidate = getAllDelegationCandidates().find(c => c.id === memberId);
            const pos = DELEGATION_POSITIONS.find(p => p.id === positionId);
            if (!candidate || !pos) return;
            const check = evaluateDelegationQualification(candidate, positionId);
            if (!check.qualified) {
                delegationFeedback = { type: 'error', title: `Not Qualified for ${pos.title}`, text: check.reason };
                renderPersonnelModal();
                return;
            }
            if (!check.requiresWrittenPermission) {
                delegationState[positionId] = { assigneeId: candidate.id, writtenPermission: false, issuedDay: currentDay };
                delegationFeedback = { type: 'success', title: `${pos.title} Assigned to Medical Director`, text: check.reason };
                syncLegacyDelegationFlags();
                renderPersonnelModal();
                scheduleGameSave();
                return;
            }
            openDelegationPermissionModal(candidate, pos, check);
        }
        function openDelegationPermissionModal(candidate, pos, check) {
            const modal = document.getElementById('delegation-permission-modal');
            const body = document.getElementById('delegation-permission-body');
            if (!modal || !body) return;
            const role = personnelRoles.find(r => r.id === candidate.roleId);
            const exp = getStaffExperienceYears(candidate);
            pendingDelegationApproval = { memberId: candidate.id, positionId: pos.id };
            body.innerHTML = `
                <div class="delegation-letter-card">
                    <div class="delegation-letter-header">
                        <span class="delegation-letter-avatar">${getPersonnelAvatarHtml(candidate)}</span>
                        <div>
                            <strong>${getPersonnelDisplayName(candidate)}</strong>
                            <span class="delegation-cred-line">${candidate.title} · ${role?.degree || ''} · ${exp.toFixed(1)} yrs experience</span>
                            <span class="delegation-citation-pill">${pos.citation}</span>
                        </div>
                    </div>
                    <p class="delegation-letter-verify">✓ <strong>Qualification Verified:</strong> ${check.reason}</p>
                    <div class="delegation-letter-statement">
                        <h4>Written Delegation Authorization</h4>
                        <p>Under CLIA (42 CFR §493.1407 / §493.1445) and CAP accreditation standards, delegating <strong>${pos.title}</strong> duties to a non-Director requires documented <strong>written permission</strong> from the Laboratory Director:</p>
                        <p class="delegation-quote">“I, as Laboratory Director, hereby delegate the duties of <strong>${pos.title}</strong> (${pos.scope}) to <strong>${getPersonnelDisplayName(candidate)} (${candidate.title})</strong>, effective Day ${currentDay}, having verified their CLIA credentials. I acknowledge that ultimate regulatory responsibility remains with the Laboratory Director.”</p>
                        <p class="devtools-note"><strong>Delegated scope:</strong> ${pos.dutiesText}</p>
                    </div>
                </div>
                <div class="cap-form-actions">
                    <button type="button" class="quiz-back-btn" onclick="closeDelegationPermissionModal()">Cancel</button>
                    <button type="button" class="compliance-action" onclick="confirmIssueWrittenPermission()">Issue Written Permission (Day ${currentDay})</button>
                </div>
            `;
            modal.style.display = 'flex';
        }
        function closeDelegationPermissionModal() {
            const modal = document.getElementById('delegation-permission-modal');
            if (modal) modal.style.display = 'none';
            pendingDelegationApproval = null;
        }
        function confirmIssueWrittenPermission() {
            if (!pendingDelegationApproval) return;
            const { memberId, positionId } = pendingDelegationApproval;
            const candidate = getAllDelegationCandidates().find(c => c.id === memberId);
            const pos = DELEGATION_POSITIONS.find(p => p.id === positionId);
            if (!candidate || !pos) {
                closeDelegationPermissionModal();
                return;
            }
            delegationState[positionId] = {
                assigneeId: candidate.id,
                writtenPermission: true,
                issuedDay: currentDay
            };
            syncLegacyDelegationFlags();
            delegationFeedback = {
                type: 'success',
                title: `Written Permission Issued · ${pos.title}`,
                text: `${getPersonnelDisplayName(candidate)} (${candidate.title}) is formally authorized in writing as ${pos.title} (Day ${currentDay}).`
            };
            recordTurnEvent({
                category: 'event',
                severity: 'info',
                title: `Written Delegation Issued: ${pos.title}`,
                detail: `Laboratory Director issued written permission delegating ${pos.title} duties to ${getPersonnelDisplayName(candidate)} (${candidate.title}, ${pos.citation}).`
            });
            closeDelegationPermissionModal();
            renderPersonnelModal();
            scheduleGameSave();
        }
        function clearDelegationSlot(positionId) {
            if (!delegationState[positionId]) return;
            const pos = DELEGATION_POSITIONS.find(p => p.id === positionId);
            delegationState[positionId] = { assigneeId: null, writtenPermission: false, issuedDay: null };
            syncLegacyDelegationFlags();
            delegationFeedback = {
                type: 'info',
                title: `${pos?.title || 'Position'} Cleared`,
                text: 'Delegation revoked. Drag a qualified staff member or the Medical Director into this slot to assign it.'
            };
            renderPersonnelModal();
            scheduleGameSave();
        }
        function toggleSupervisorDelegation(personnelId) {
            openPersonnelFolder('delegation');
        }
        function getAuthorizedCompetencySigners() {
            const signers = [{ id: 'medical_director', label: 'Medical Director (You)' }];
            const seen = new Set(['player-medical-director']);
            ['technical_supervisor', 'technical_consultant', 'general_supervisor'].forEach(posId => {
                const slot = delegationState[posId];
                if (!slot?.assigneeId || !slot.writtenPermission || seen.has(slot.assigneeId)) return;
                const member = personnel.find(item => item.id === slot.assigneeId);
                const pos = DELEGATION_POSITIONS.find(p => p.id === posId);
                if (member && pos) {
                    seen.add(member.id);
                    signers.push({ id: member.id, label: `${getPersonnelDisplayName(member)} · ${pos.title} (Written Permission Day ${slot.issuedDay ?? 1})` });
                }
            });
            return signers;
        }
        let draggedDelegationMemberId = null;
        let delegationDragGhost = null;
        function handleDelegationPointerDown(event) {
            const card = event.target.closest('[data-delegation-staff-id]');
            if (!card || event.button !== 0) return;
            draggedDelegationMemberId = card.dataset.delegationStaffId;
            const candidate = getAllDelegationCandidates().find(c => c.id === draggedDelegationMemberId);
            if (!candidate) {
                draggedDelegationMemberId = null;
                return;
            }
            card.classList.add('dragging');
            delegationDragGhost = card.cloneNode(true);
            delegationDragGhost.classList.add('delegation-drag-ghost');
            document.body.appendChild(delegationDragGhost);
            document.querySelectorAll('[data-delegation-slot-id]').forEach(slotEl => {
                const posId = slotEl.dataset.delegationSlotId;
                const check = evaluateDelegationQualification(candidate, posId);
                slotEl.classList.toggle('drag-eligible', check.qualified);
                slotEl.classList.toggle('drag-ineligible', !check.qualified);
            });
            moveDelegationDragGhost(event);
            event.preventDefault();
        }
        function moveDelegationDragGhost(event) {
            if (!draggedDelegationMemberId) return;
            if (delegationDragGhost) {
                delegationDragGhost.style.left = `${event.clientX}px`;
                delegationDragGhost.style.top = `${event.clientY}px`;
            }
            document.querySelectorAll('[data-delegation-slot-id]').forEach(el => el.classList.remove('drop-hover'));
            const hit = document.elementFromPoint(event.clientX, event.clientY);
            const assignedInst = ownedInstruments.find(inst => inst.id === (instrumentId || member.assignedInstrumentId));
            const targetCatalogId = catalogId || assignedInst?.catalogId || ownedInstruments[0]?.catalogId || 'benchtop_poc_analyzer';
            activeCompetencyTarget = { personnelId, catalogId: targetCatalogId, instrumentId: assignedInst?.id || null, lockedToInstrument: Boolean(assignedInst) };
            renderCompetencyModal();
            document.getElementById('competency-modal').style.display = 'flex';
        }
        function trainAssignedStaffOnWorkstation(instId) {
            const inst = ownedInstruments.find(item => item.id === instId);
            const cat = getCatalogItem(inst?.catalogId);
            const member = personnel.find(item => item.id === inst?.staffAssignmentId);
            if (!inst || !cat || !member) return;
            const signerSelect = document.getElementById('workstation-train-signer');
            const signerLabel = signerSelect?.options[signerSelect.selectedIndex]?.text || 'Medical Director (You)';
            member.training ||= {};
            member.training[cat.id] = { trainedDay: currentDay, signedBy: signerLabel, instrumentName: inst.name };
            recordTurnEvent({
                category: 'event',
                severity: 'info',
                title: `Workstation Training Saved: ${member.title}`,
                detail: `${member.title} completed initial training on ${inst.name} (${cat.name}), signed off by ${signerLabel}.`
            });
            updatePersonnelAlertBadge();
            renderOwnedInstrumentSprites();
            openInstrumentDetail(inst.id);
            if (document.getElementById('personnel-modal')?.style.display === 'flex') renderPersonnelModal();
            scheduleGameSave();
        }
        function closeCompetencyModal() {
            document.getElementById('competency-modal').style.display = 'none';
            activeCompetencyTarget = null;
        }
        function selectCompetencyAnalyzer(catalogId) {
            if (!activeCompetencyTarget) return;
            activeCompetencyTarget.catalogId = catalogId;
            renderCompetencyModal();
        }
        function selectAllCompetencyElements() {
            document.querySelectorAll('.competency-element-check').forEach(cb => { cb.checked = true; });
        }
        function signOffTrainingOrCompetency(mode) {
            if (!activeCompetencyTarget) return;
            const member = personnel.find(item => item.id === activeCompetencyTarget.personnelId);
            const cat = getCatalogItem(activeCompetencyTarget.catalogId);
            if (!member || !cat) return;
            const signerSelect = document.getElementById('competency-signer-select');
            const signerLabel = signerSelect?.options[signerSelect.selectedIndex]?.text || 'Medical Director (You)';
            member.training ||= {};
            member.competencies ||= {};

            if (mode === 'training') {
                member.training[cat.id] = { trainedDay: currentDay, signedBy: signerLabel };
                recordTurnEvent({ category: 'event', severity: 'info', title: `Initial Training Signed: ${member.title}`, detail: `${cat.name} initial training signed off by ${signerLabel}.` });
            } else {
                const checks = Array.from(document.querySelectorAll('.competency-element-check'));
                if (!checks.length || !checks.every(cb => cb.checked)) {
                    alert('Verify all 6 CLIA competency elements before signing off.');
                    return;
                }
                const comp = getStaffCompetencyStatus(member, cat.id);
                member.competencies[cat.id] ||= [];
                member.competencies[cat.id].push({
                    type: comp.nextType || 'annual',
                    label: comp.nextLabel || 'Annual',
                    completedDay: currentDay,
                    signedBy: signerLabel,
                    elementsVerified: 6
                });
                recordTurnEvent({ category: 'event', severity: 'info', title: `${comp.nextLabel || 'Annual'} Competency Completed: ${member.title}`, detail: `All 6 CLIA competency elements on ${cat.name} verified by ${signerLabel}.` });
            }
            updatePersonnelAlertBadge();
            renderCompetencyModal();
            if (document.getElementById('personnel-modal')?.style.display === 'flex') renderPersonnelModal();
            if (activeInstrumentDetailId && document.getElementById('instrument-detail-modal')?.style.display === 'flex') openInstrumentDetail(activeInstrumentDetailId);
            scheduleGameSave();
        }
        function renderCompetencyModal() {
            const content = document.getElementById('competency-content');
            const subtitle = document.getElementById('competency-subtitle');
            if (!content || !activeCompetencyTarget) return;
            const member = personnel.find(item => item.id === activeCompetencyTarget.personnelId);
            const cat = getCatalogItem(activeCompetencyTarget.catalogId);
            if (!member || !cat) return;
            if (subtitle) subtitle.textContent = `${member.title} · Per-analyzer initial training & CLIA 6-element competency assessments`;
            const comp = getStaffCompetencyStatus(member, cat.id);
            const signers = getAuthorizedCompetencySigners();
            const eligibleCatalogs = instrumentCatalog.filter(c => canRoleOperateCatalog(member.roleId, c));
            const history = Array.isArray(member.competencies?.[cat.id]) ? member.competencies[cat.id] : [];
            const trained = member.training?.[cat.id] || null;
            const canSignComp = Boolean(trained && !cat.waived);

            const instForTarget = activeCompetencyTarget.instrumentId
                ? ownedInstruments.find(i => i.id === activeCompetencyTarget.instrumentId)
                : ownedInstruments.find(i => i.id === member.assignedInstrumentId);
            const analyzerSelectorHtml = activeCompetencyTarget.lockedToInstrument
                ? `<div class="compliance-section"><h3>Assigned Workstation</h3><strong>${instForTarget ? `${instForTarget.name} (${cat.name})` : cat.name}</strong></div>`
                : `<div class="compliance-section"><h3>Analyzer Model</h3><div class="avatar-pill-grid">${eligibleCatalogs.map(c => `<button type="button" class="avatar-pill-btn ${c.id === cat.id ? 'active' : ''}" onclick="selectCompetencyAnalyzer('${c.id}')">${c.name}</button>`).join('')}</div></div>`;

            content.innerHTML = `
                ${analyzerSelectorHtml}
                <div class="compliance-section">
                    <div class="compliance-status">
                        <div>
                            <h3>Status on ${cat.name}</h3>
                            <strong>${comp.label}</strong>
                            <p class="devtools-note">${trained ? `Initial training signed Day ${trained.trainedDay} by ${trained.signedBy}.` : 'Initial training has not yet been signed off for this analyzer.'}</p>
                        </div>
                        <span class="status-badge ${comp.status === 'current' ? 'badge-pass' : comp.status === 'due-soon' ? 'badge-offline' : 'badge-fail'}">${comp.status === 'current' ? 'Compliant' : comp.status === 'due-soon' ? 'Due Soon' : 'Action Needed'}</span>
                    </div>
                </div>
                <div class="compliance-section">
                    <h3>Authorizing Supervisor</h3>
                    <p class="devtools-note">Assessments must be signed by the Medical Director or a formally delegated Technical Consultant, Technical Supervisor, or General Supervisor.</p>
                    <select id="competency-signer-select" class="competency-select">
                        ${signers.map(s => `<option value="${s.id}">${s.label}</option>`).join('')}
                    </select>
                </div>
                ${!trained ? `
                    <div class="compliance-section">
                        <h3>Step 1 · Initial Analyzer Training</h3>
                        <p class="devtools-note">Confirm ${member.title} has completed manufacturer &amp; SOP initial training on ${cat.name} before independent patient testing.</p>
                        <button class="compliance-action" onclick="signOffTrainingOrCompetency('training')">Sign Off Initial Training (Day ${currentDay})</button>
                    </div>
                ` : canSignComp ? `
                    <div class="compliance-section">
                        <div class="compliance-status" style="margin-bottom:10px;">
                            <h3 style="margin:0;">CLIA 6-Element Competency (${comp.nextLabel})</h3>
                            <button type="button" class="quiz-back-btn" onclick="selectAllCompetencyElements()">Verify All 6 Elements</button>
                        </div>
                        <div class="competency-checklist">
                            ${CLIA_COMPETENCY_ELEMENTS.map((el, idx) => `<label class="competency-check-item"><input type="checkbox" class="competency-element-check"><span><strong>Element ${idx + 1}:</strong> ${el}</span></label>`).join('')}
                        </div>
                        <div class="cap-form-actions">
                            <button class="compliance-action" onclick="signOffTrainingOrCompetency('competency')">Sign Off ${comp.nextLabel} Competency (Day ${currentDay})</button>
                        </div>
                    </div>
                ` : '<div class="compliance-section"><p class="devtools-note">CLIA-waived instruments require documented initial training per manufacturer IFU; 6-element non-waived competency assessments apply once operating moderate- or high-complexity analyzers.</p></div>'}
                ${history.length ? `
                    <div class="compliance-section">
                        <h3>Competency History</h3>
                        <ul class="sendout-tier-list">${history.map(h => `<li><strong>${h.label} Competency</strong> · Completed Day ${h.completedDay} · All 6 elements verified · Signed by ${h.signedBy}</li>`).join('')}</ul>
                    </div>
                ` : ''}
            `;
        }
        function firePersonnel(personnelId) {
            const memberIndex = personnel.findIndex(member => member.id === personnelId);
            if (memberIndex < 0) return;
            const member = personnel[memberIndex];
            if (!window.confirm(`Fire ${member.title}? This will remove them from the roster and free their assigned analyzer(s).`)) return;
            ownedInstruments.forEach(inst => {
                if (inst.staffAssignmentId === member.id) {
                    inst.staffAssignmentId = null;
                    inst.status = 'Offline';
                }
            });
            Object.keys(delegationState).forEach(posId => {
                if (delegationState[posId]?.assigneeId === member.id) {
                    delegationState[posId] = { assigneeId: null, writtenPermission: false, issuedDay: null };
                }
            });
            if (statChatState.threads?.[member.id]) {
                delete statChatState.threads[member.id];
            }
            if (statChatState.floorNotifThreadId === member.id) {
                statChatState.floorNotifThreadId = null;
            }
            if (statChatState.activeThreadId === member.id) {
                statChatState.activeThreadId = 'clinician_hematology';
            }
            personnel.splice(memberIndex, 1);
            syncLegacyDelegationFlags();
            renderOwnedInstrumentSprites();
            if (rosterModal.style.display === 'flex') populateRoster();
            renderPersonnelModal();
            updateUI();
            scheduleGameSave();
        }
        function openDelegationPositionModal(positionId) {
            const pos = DELEGATION_POSITIONS.find(p => p.id === positionId);
            const modal = document.getElementById('role-info-modal');
            const titleEl = document.getElementById('role-info-title');
            const body = document.getElementById('role-info-body');
            if (!pos || !modal || !body) return;
            if (titleEl) titleEl.textContent = pos.title;

            const permSummary = pos.lockedToDirector
                ? 'Non-delegable — must be held permanently by the Laboratory Director.'
                : 'Written permission signed by the Laboratory Director is required whenever delegated to non-Director staff. No written permission is needed if held directly by the Medical Director.';

            body.innerHTML = `
                <div class="delegation-pos-modal-meta">
                    <span class="delegation-scope-tag ${pos.lockedToDirector ? 'locked' : ''}">${pos.scope}</span>
                    <span class="delegation-citation-pill">${pos.citation}</span>
                </div>
                <div class="compliance-section">
                    <h3>Complexity &amp; Scope</h3>
                    <p class="devtools-note" style="margin:0; color:var(--text-main); line-height:1.5;"><strong>${pos.scope}</strong> — ${pos.dutiesText}</p>
                </div>
                <div class="compliance-section">
                    <h3>CLIA Qualifications Required</h3>
                    <p class="devtools-note" style="margin:0; color:var(--text-main); line-height:1.5;">${pos.requirementsText}</p>
                </div>
                <div class="compliance-section">
                    <h3>Written Permission Rule</h3>
                    <p class="devtools-note" style="margin:0; color:var(--text-main); line-height:1.5;">${permSummary}</p>
                </div>
                <div class="cap-form-actions">
                    <button type="button" class="quiz-back-btn" onclick="closeRoleInfoModal()">Close</button>
                </div>
            `;
            modal.style.display = 'flex';
        }
        function renderDelegationTab(content) {
            const candidates = getAllDelegationCandidates();
            const feedbackHtml = delegationFeedback
                ? `<div class="delegation-feedback-banner ${delegationFeedback.type}"><div><strong>${delegationFeedback.title}</strong><p>${delegationFeedback.text}</p></div><button type="button" class="delegation-feedback-close" onclick="delegationFeedback=null; renderPersonnelModal();">&times;</button></div>`
                : '';

            const slotsHtml = DELEGATION_POSITIONS.map(pos => {
                if (pos.lockedToDirector) {
                    return `
                        <article class="delegation-slot-card delegation-slot-row locked-director" data-delegation-slot-id="${pos.id}">
                            <button type="button" class="delegation-pos-title-btn" onclick="openDelegationPositionModal('${pos.id}')" title="Click to view complexity and qualifications">
                                <span>${pos.title}</span><span class="role-title-info-icon">ⓘ</span>
                            </button>
                            <div class="delegation-row-slot">
                                <div class="delegation-slot-assigned director-locked-badge">
                                    <span class="delegation-mini-avatar">${personnelRoleSprite('medical_director')}</span>
                                    <div class="delegation-assigned-meta">
                                        <strong>Medical Director (You)</strong>
                                        <span class="delegation-perm-badge native">Non-Delegable</span>
                                    </div>
                                </div>
                            </div>
                        </article>`;
                }

                const slotState = delegationState[pos.id] || { assigneeId: null, writtenPermission: false, issuedDay: null };
                const assignee = candidates.find(c => c.id === slotState.assigneeId) || null;

                const assignedHtml = assignee
                    ? `<div class="delegation-slot-assigned ${assignee.playerRole ? 'director-filled' : 'delegate-filled'}">
                            <span class="delegation-mini-avatar">${getPersonnelAvatarHtml(assignee)}</span>
                            <div class="delegation-assigned-meta">
                                <strong>${getPersonnelDisplayName(assignee)}${assignee.playerRole ? '' : ` · ${getPersonnelShortLabel(assignee)}`}</strong>
                                <span class="delegation-perm-badge ${assignee.playerRole ? 'native' : 'written'}">${assignee.playerRole ? 'Director Authority' : `✓ Written Permission (D${slotState.issuedDay ?? 1})`}</span>
                            </div>
                            <button type="button" class="delegation-clear-btn" onclick="clearDelegationSlot('${pos.id}')" title="Remove from slot">&times;</button>
                       </div>`
                    : `<div class="delegation-drop-placeholder">Drop qualified staff here</div>`;

                return `
                    <article class="delegation-slot-card delegation-slot-row ${assignee ? 'occupied' : 'vacant'}" data-delegation-slot-id="${pos.id}">
                        <button type="button" class="delegation-pos-title-btn" onclick="openDelegationPositionModal('${pos.id}')" title="Click to view complexity and qualifications">
                            <span>${pos.title}</span><span class="role-title-info-icon">ⓘ</span>
                        </button>
                        <div class="delegation-row-slot">${assignedHtml}</div>
                    </article>`;
            }).join('');

            const candidatesHtml = candidates.map(member => {
                const exp = getStaffExperienceYears(member);
                return `
                    <div class="delegation-person-card" data-delegation-staff-id="${member.id}" title="Drag onto a position slot on the left">
                        <span class="delegation-person-avatar">${getPersonnelAvatarHtml(member)}</span>
                        <div class="delegation-person-info">
                            <div class="delegation-person-name">
                                <strong>${getPersonnelDisplayName(member)}</strong>
                                <span class="delegation-drag-hint">⋮⋮</span>
                            </div>
                            <span class="delegation-exp-line">${member.playerRole ? 'MD/DO · Director' : `${getPersonnelShortLabel(member)} · ${exp.toFixed(1)} yrs exp.`}</span>
                        </div>
                    </div>`;
            }).join('');

            content.innerHTML = `
                ${feedbackHtml}
                <div class="delegation-workspace">
                    <div class="delegation-slots-column">
                        <div class="delegation-col-header">
                            <h3>Delegation Positions</h3>
                            <span>Click any title for complexity &amp; qualifications</span>
                        </div>
                        <div class="delegation-slots-list">${slotsHtml}</div>
                    </div>
                    <aside class="delegation-roster-column">
                        <div class="delegation-col-header">
                            <h3>Available Personnel</h3>
                            <span>${candidates.length}</span>
                        </div>
                        <div class="delegation-roster-list">${candidatesHtml}</div>
                    </aside>
                </div>
            `;
        }
        function openRoleInfoModal(roleId) {
            const role = personnelRoles.find(item => item.id === roleId);
            const modal = document.getElementById('role-info-modal');
            const titleEl = document.getElementById('role-info-title');
            const body = document.getElementById('role-info-body');
            if (!role || !modal || !body) return;
            if (titleEl) titleEl.textContent = role.title;

            const eligibilityRows = Array.isArray(role.delegationEligibility) && role.delegationEligibility.length
                ? role.delegationEligibility.map(item => `
                    <div class="role-elig-row ${item.eligible ? 'eligible' : 'ineligible'}">
                        <div class="role-elig-top">
                            <strong>${item.role}</strong>
                            <span class="role-elig-pill ${item.eligible ? 'yes' : 'no'}">${item.eligible ? '✓ ' : '✕ '}${item.timing}</span>
                        </div>
                        <p>${item.note}</p>
                    </div>`).join('')
                : '<p class="devtools-note">Standard CLIA qualification rules apply based on degree and nonwaived laboratory experience.</p>';

            body.innerHTML = `
                <div class="role-info-hero">
                    <span class="role-info-avatar">${personnelRoleSprite(role.id)}</span>
                    <div>
                        <span class="personnel-tier">${role.tier}</span>
                        <h3>${role.title}</h3>
                        <span class="role-info-degree">${role.degree || ''}</span>
                    </div>
                </div>
                <div class="compliance-section">
                    <h3>Schooling &amp; Education Requirements</h3>
                    <p class="devtools-note" style="margin:0; color:var(--text-main); line-height:1.5;">${role.schoolingSummary || role.degree || ''}</p>
                </div>
                <div class="compliance-section">
                    <h3>CLIA &amp; CAP Delegation Eligibility</h3>
                    <div class="role-elig-list">${eligibilityRows}</div>
                    <p class="devtools-note" style="margin:10px 0 0;">To promote a qualified MLT or MLS into leadership, open the <strong>Delegation</strong> tab, drag them into an eligible CLIA slot, and click <strong>Issue Written Permission</strong>.</p>
                </div>
                <div class="cap-form-actions">
                    <button type="button" class="quiz-back-btn" onclick="closeRoleInfoModal()">Close</button>
                </div>
            `;
            modal.style.display = 'flex';
        }
        function closeRoleInfoModal() {
            const modal = document.getElementById('role-info-modal');
            if (modal) modal.style.display = 'none';
        }
        let activeStaffProfileId = null;
        function closeStaffProfileModal() {
            const modal = document.getElementById('staff-profile-modal');
            if (modal) modal.style.display = 'none';
            activeStaffProfileId = null;
        }
        function openStaffProfileModal(memberId) {
            const member = getAllDelegationCandidates().find(c => c.id === memberId);
            const modal = document.getElementById('staff-profile-modal');
            const titleEl = document.getElementById('staff-profile-title');
            const body = document.getElementById('staff-profile-body');
            if (!member || !modal || !body) return;
            activeStaffProfileId = memberId;
            const role = personnelRoles.find(r => r.id === member.roleId);
            const displayName = getPersonnelDisplayName(member);
            const expTotal = getStaffExperienceYears(member);
            const priorExp = Number.isFinite(member.priorExperienceYears) ? member.priorExperienceYears : (role?.baseExperienceYears ?? 0);
            const inLabDays = Math.max(0, currentDay - (member.hiredDay ?? 1));
            const assignedInsts = !member.playerRole ? ownedInstruments.filter(inst => inst.staffAssignmentId === member.id) : [];

            if (titleEl) titleEl.textContent = displayName;

            const delegatedPositions = DELEGATION_POSITIONS.filter(pos => {
                if (pos.lockedToDirector) return Boolean(member.playerRole);
                const slot = delegationState[pos.id];
                return slot?.assigneeId === member.id && (member.playerRole || slot.writtenPermission);
            });

            const delegationsHtml = delegatedPositions.length
                ? `<div class="staff-profile-list">${delegatedPositions.map(pos => {
                    const slot = delegationState[pos.id];
                    const badgeText = pos.lockedToDirector
                        ? 'Permanent Director Authority'
                        : member.playerRole
                            ? 'Inherent Director Authority'
                            : `✓ Written Permission · Day ${slot?.issuedDay ?? 1}`;
                    return `
                        <div class="staff-profile-item">
                            <div>
                                <strong>${pos.title}</strong>
                                <span class="budget-formula">${pos.citation} · ${pos.scope}</span>
                            </div>
                            <span class="delegation-perm-badge ${member.playerRole ? 'native' : 'written'}">${badgeText}</span>
                        </div>`;
                }).join('')}</div>`
                : `<div class="staff-profile-empty"><span>No active CLIA/CAP delegations assigned.</span><button type="button" class="personnel-inline-link" onclick="closeStaffProfileModal(); openPersonnelModal(); openPersonnelFolder('delegation')">Open Delegation Tab ▸</button></div>`;

            const seenCatalogIds = new Set();
            const trainingEntries = [];
            if (!member.playerRole) {
                Object.entries(member.training || {}).forEach(([catId, info]) => {
                    const cat = getCatalogItem(catId);
                    if (!cat) return;
                    seenCatalogIds.add(catId);
                    const history = Array.isArray(member.competencies?.[catId]) ? member.competencies[catId] : [];
                    const comp = getStaffCompetencyStatus(member, catId);
                    const linkedInst = assignedInsts.find(i => i.catalogId === catId) || null;
                    trainingEntries.push({ cat, info, history, comp, linkedInst });
                });
                assignedInsts.forEach(inst => {
                    if (seenCatalogIds.has(inst.catalogId)) return;
                    const cat = getCatalogItem(inst.catalogId);
                    if (!cat) return;
                    seenCatalogIds.add(inst.catalogId);
                    const comp = getStaffCompetencyStatus(member, inst.catalogId);
                    trainingEntries.push({ cat, info: null, history: [], comp, linkedInst: inst });
                });
            }

            const trainingHtml = member.playerRole
                ? `<p class="devtools-note" style="margin:0;">As Laboratory Director, you authorize initial staff training, 6-element competency assessments, SOPs, and written CLIA delegations across the laboratory.</p>`
                : trainingEntries.length
                    ? `<div class="staff-profile-list">${trainingEntries.map(({ cat, info, history, comp, linkedInst }) => `
                        <div class="staff-profile-item">
                            <div>
                                <strong>${linkedInst ? `${linkedInst.name}` : cat.name}</strong>
                                <span class="budget-formula">${info
                                    ? `Initial training completed Day ${info.trainedDay} · Signed by ${info.signedBy}${history.length ? ` · ${history.length} competency assessment${history.length === 1 ? '' : 's'} logged` : ''}`
                                    : 'Assigned to workstation — initial training not yet signed off'}</span>
                            </div>
                            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                                <span class="status-badge ${comp.status === 'current' ? 'badge-pass' : comp.status === 'due-soon' ? 'badge-offline' : 'badge-fail'}">${comp.label}</span>
                                ${linkedInst ? `<button type="button" class="personnel-inline-link" onclick="closeStaffProfileModal(); closePersonnelModal(); openInstrumentDetail('${linkedInst.id}')">Workstation ▸</button>` : ''}
                            </div>
                        </div>`).join('')}</div>`
                    : `<div class="staff-profile-empty"><span>No analyzer training completed yet. Drag ${getPersonnelFirstName(member)} onto an analyzer on the lab floor and open its workstation to sign off initial training.</span></div>`;

            const assignmentHtml = member.playerRole
                ? '<strong>Laboratory-Wide Oversight</strong><small>Medical Director</small>'
                : assignedInsts.length
                    ? `<strong>${assignedInsts.map(i => i.name).join(' + ')}</strong><button type="button" class="personnel-inline-link" style="margin-left:0; padding-left:0;" onclick="closeStaffProfileModal(); closePersonnelModal(); openInstrumentDetail('${assignedInsts[0].id}')">Open Workstation ▸</button>`
                    : '<strong>Unassigned</strong><small>Available in Personnel Dock</small>';

            body.innerHTML = `
                <div class="staff-profile-hero">
                    <span class="staff-profile-avatar">${getPersonnelAvatarHtml(member)}</span>
                    <div class="staff-profile-identity">
                        <span class="personnel-tier">${role?.tier || 'Laboratory Staff'}</span>
                        <h3>${displayName}</h3>
                        <button type="button" class="role-title-link staff-profile-role-btn" onclick="openRoleInfoModal('${member.roleId}')">${member.title} <span class="role-title-info-icon">ⓘ Schooling &amp; CLIA Rules</span></button>
                        <span class="delegation-cred-line">${role?.degree || ''}</span>
                    </div>
                </div>

                <div class="scoreboard-summary staff-profile-kpis">
                    <div class="scoreboard-kpi"><span>Hire Date</span><strong>Day ${member.hiredDay ?? 1}</strong><small class="staff-kpi-sub">${inLabDays} day${inLabDays === 1 ? '' : 's'} on staff</small></div>
                    <div class="scoreboard-kpi"><span>Experience</span><strong>${member.playerRole ? '10+ yrs' : `${expTotal.toFixed(1)} yrs`}</strong><small class="staff-kpi-sub">${member.playerRole ? 'Board-Certified' : `${priorExp} yrs prior + ${(expTotal - priorExp).toFixed(1)} in-lab`}</small></div>
                    <div class="scoreboard-kpi"><span>Compensation</span><strong>${member.playerRole ? 'Director' : `$${Number(member.salary).toFixed(2)}/day`}</strong><small class="staff-kpi-sub">${member.playerRole ? '$0 payroll' : `$${Number(member.annualSalary || 0).toLocaleString()}/year`}</small></div>
                    <div class="scoreboard-kpi"><span>Assignment</span><div class="staff-kpi-assign">${assignmentHtml}</div></div>
                </div>

                <div class="compliance-section">
                    <h3>Active CLIA &amp; CAP Delegations</h3>
                    ${delegationsHtml}
                </div>

                <div class="compliance-section">
                    <h3>Training &amp; Competency Completed</h3>
                    ${trainingHtml}
                </div>

                <div class="cap-form-actions">
                    ${member.playerRole ? '<button type="button" class="quiz-back-btn" onclick="closeStaffProfileModal(); window.labCloud && window.labCloud.openAvatarModal(false)">Customize Avatar</button>' : `<button type="button" class="personnel-fire-btn" style="margin-right:auto; width:auto; padding:9px 14px;" onclick="closeStaffProfileModal(); firePersonnel('${member.id}')">Fire Employee</button>`}
                    <button type="button" class="compliance-action" onclick="closeStaffProfileModal()">Close</button>
                </div>
            `;
            modal.style.display = 'flex';
        }
        function renderPersonnelModal() {
            const content = document.getElementById('personnel-content');
            const existingTab = document.getElementById('personnel-existing-tab');
            const hireTab = document.getElementById('personnel-hire-tab');
            const delegationTab = document.getElementById('personnel-delegation-tab');
            const count = document.getElementById('personnel-existing-count');
            const delegationCount = document.getElementById('personnel-delegation-count');
            const summary = document.getElementById('personnel-summary');
            if (!content || !existingTab || !hireTab || !count || !summary) return;
            existingTab.classList.toggle('active', activePersonnelFolder === 'existing');
            hireTab.classList.toggle('active', activePersonnelFolder === 'hire');
            delegationTab?.classList.toggle('active', activePersonnelFolder === 'delegation');
            const existingPersonnel = getAllDelegationCandidates();
            count.textContent = existingPersonnel.length;
            if (delegationCount) {
                const activeDelegations = Object.values(delegationState).filter(s => s?.assigneeId && s.assigneeId !== 'player-medical-director' && s.writtenPermission).length;
                delegationCount.textContent = activeDelegations;
            }
            const dailyPayroll = getDailyPersonnelPayroll();
            const annualPayroll = personnel.reduce((total, member) => total + (Number(member.annualSalary) || (Number(member.salary) || 0) * 365), 0);
            summary.textContent = `${personnel.length} staff hires · Medical Director: You · $${dailyPayroll.toLocaleString(undefined, { maximumFractionDigits: 2 })}/day · ~$${Math.round(annualPayroll).toLocaleString()}/year`;
            if (activePersonnelFolder === 'delegation') {
                renderDelegationTab(content);
                return;
            }
            if (activePersonnelFolder === 'existing') {
                content.innerHTML = `<div class="personnel-list">${existingPersonnel.map(member => {
                    const role = personnelRoles.find(item => item.id === member.roleId);
                    const displayName = getPersonnelDisplayName(member);
                    const actionButtons = member.playerRole ? '' : `
                        <div class="personnel-card-actions">
                            <button class="personnel-fire-btn" onclick="firePersonnel('${member.id}')">Fire</button>
                        </div>`;
                    return `<article class="personnel-card existing-personnel-card ${member.playerRole ? 'personnel-player-card' : ''}"><button type="button" class="existing-avatar-btn" onclick="openStaffProfileModal('${member.id}')" title="View ${displayName}'s profile">${getPersonnelAvatarHtml(member)}</button><div class="personnel-card-heading"><span class="personnel-tier">${role?.tier || 'Laboratory Staff'}</span>${member.playerRole ? '<span class="personnel-player-tag">You.</span>' : `<span class="personnel-hired-day">Hired Day ${member.hiredDay ?? 1}</span>`}</div><div class="existing-name-block"><button type="button" class="existing-name-btn" onclick="openStaffProfileModal('${member.id}')" title="View ${displayName}'s employee profile"><strong>${displayName}</strong> <span class="role-title-info-icon">▸</span></button><span class="existing-role-sub">${member.title}</span></div><p>${role?.description || 'Laboratory team member.'}</p><div class="personnel-card-footer"><span>Estimated compensation</span><strong>${member.playerRole ? 'Player role' : `$${Number(member.salary).toFixed(2)} / day · $${Number(member.annualSalary || 0).toLocaleString()} / year`}</strong></div>${actionButtons}</article>`;
                }).join('')}</div>`;
                return;
            }
            content.innerHTML = `<div class="personnel-list">${personnelRoles.filter(role => !role.playerRole && role.hireable !== false).map(role => {
                const unavailable = currentDay < role.unlockDay;
                const roleCount = personnel.filter(member => member.roleId === role.id).length;
                return `<article class="personnel-card"><div class="personnel-card-heading"><span class="personnel-tier">${role.tier}</span>${roleCount ? `<span class="personnel-hired-day">${roleCount} hired</span>` : ''}</div><h3><button type="button" class="role-title-link" onclick="openRoleInfoModal('${role.id}')" title="Click for schooling and CLIA delegation eligibility">${role.title} <span class="role-title-info-icon">ⓘ</span></button></h3><p>${role.description}</p><div class="personnel-card-footer"><span>Daily pay</span><strong>$${role.salary.toFixed(2)} / day<br>$${role.annualSalary.toLocaleString()} / year</strong></div><button class="personnel-hire-btn" ${unavailable ? 'disabled' : ''} onclick="hirePersonnel('${role.id}')">${unavailable ? `Available Day ${role.unlockDay}` : 'Hire'}</button>${personnelRoleSprite(role.id)}</article>`;
            }).join('')}</div>`;
        }
        function openSopModal(instId) {
            if (activeInstrument) return;
            const inst = ownedInstruments.find(item => item.id === instId);
            const catalogData = getCatalogItem(inst?.catalogId);
            if (!inst || !catalogData) return;
            activeSopInstrumentId = instId;
            const sopPolicies = {
                benchtop_poc_analyzer: { title: 'Benchtop POC Hematology Analyzer Operations (CLIA-Waived)', purpose: 'Standardize waived point-of-care CBC testing in strict compliance with the manufacturer Instructions for Use (IFU).', steps: ['Verify analyzer warm-up and internal electronic quality checks prior to patient testing.', 'Confirm patient specimen identification and whole-blood tube mixing per IFU.', 'Aspirate specimen and monitor analyzer cycle completion.', 'Review flags; route abnormal or out-of-range flagged specimens to a reference laboratory.', 'Document daily IFU checks, reagent lot changes, and send-out referrals.'] },
                manual_esr_rack: { title: 'Manual ESR Rack Operations (CLIA-Waived Non-Automated ESR)', purpose: 'Standardize CLIA-waived non-automated Westergren erythrocyte sedimentation rate testing in strict compliance with manufacturer IFU.', steps: ['Confirm whole-blood EDTA/citrate specimen identity, absence of clots, and testing within 4 hours at room temperature (or warmed after ≤24h refrigeration).', 'Gently invert specimen to mix thoroughly and fill the graduated Westergren tube to the 0 mm mark without air bubbles.', 'Place the tube strictly vertical in the level, vibration-free rack away from direct sunlight, heat, and drafts.', 'Set the timer for exactly 60 minutes and avoid disturbing the rack during sedimentation.', 'Read the plasma-to-erythrocyte meniscus in mm/hr at 60 minutes and document results and lot checks per IFU.'] },
                automated_esr_analyzer: { title: 'Automated ESR Analyzer Operations (Moderate Complexity)', purpose: 'Provide a standardized moderate-complexity workflow for automated closed-tube photometric ESR measurement directly from EDTA specimens.', steps: ['Perform daily analyzer startup checks, prime/clean fluidics, and verify internal optical diagnostics.', 'Run and evaluate two-level (Normal and Abnormal) ESR quality controls prior to patient testing.', 'Verify EDTA specimen identity, fill volume, absence of clots, and room-temperature stability (≤4h room temp or warmed after ≤24h refrigerated).', 'Load barcoded closed EDTA tubes onto the analyzer carousel and review photometric rouleaux flags.', 'Review and transmit verified mm/hr results to the LIS; investigate any QC alert before releasing patient runs.'] },
                urine_hcg_station: { title: 'Waived Urine Pregnancy (hCG) Bench Operations', purpose: 'Ensure accurate qualitative detection of hCG in urine specimens following CLIA-waived manufacturer Instructions for Use (IFU).', steps: ['Verify cassette kit lot expiration date and room-temperature storage before opening.', 'Confirm patient identity on the urine collection cup and label the test cassette.', 'Dispense the exact specimen volume per IFU into the sample well and start the 3-minute digital timer.', 'Verify the internal procedural Control (C) line develops before reading the Test (T) line within the specified read window.', 'Report qualitative Positive/Negative result; refer equivocal or clinically discordant specimens for quantitative serum hCG send-out.'] },
                urinalysis_dipstick_station: { title: 'Waived Urinalysis Dipstick Bench Operations', purpose: 'Standardize CLIA-waived chemical urinalysis reagent strip testing strictly per manufacturer Instructions for Use (IFU).', steps: ['Confirm reagent strip bottle expiration date, tight desiccant cap seal, and normal pad coloration.', 'Mix well-labeled, room-temperature urine specimen gently and immerse all reagent pads briefly per IFU.', 'Blot strip edge gently to prevent pad cross-contamination and read each analyte at the exact IFU timing or reflectance reader cycle.', 'Document external control checks with each new lot/shipment and daily maintenance per IFU.', 'Route specimens with positive leukocyte esterase, nitrite, blood, or abnormal flags for reference microscopic UA / culture send-out.'] },
                rapid_strep_flu_station: { title: 'Waived Rapid Strep / Flu Bench Operations', purpose: 'Standardize CLIA-waived rapid Group A Strep and Influenza A/B antigen testing per manufacturer Instructions for Use (IFU).', steps: ['Verify kit expiration, storage temperature, and external positive/negative swab controls for each new lot or shipment.', 'Confirm patient identity and proper throat or nasopharyngeal swab collection type per IFU.', 'Perform timed reagent extraction and dispense into the test cartridge/reader per manufacturer instructions.', 'Confirm the internal procedural Control (C) line appears before reading results within the exact IFU read window.', 'Reflex negative pediatric Group A Strep antigen screens and clinically discordant flu swabs to backup culture or molecular PCR send-out.'] },
                mid_range_analyzer: { title: 'Mid-Range Hematology Analyzer Operations', purpose: 'Provide a consistent moderate-complexity workflow for preparing, operating, and reviewing 5-part CBC results.', steps: ['Confirm daily preventive maintenance, background counts, and reagent levels.', 'Run and evaluate multi-level hematology quality controls before patient testing.', 'Check specimen identification, clot/short-draw integrity, and analyzer flags.', 'Review abnormal differential flags and follow slide review or send-out criteria.', 'Document QC review, calibration, maintenance, and corrective actions.'] },
                top_tier_analyzer: { title: 'Top-Tier Hematology Analyzer Operations', purpose: 'Standardize high-throughput autoloader CBC and 5-part differential operations with LIS autoverification safeguards.', steps: ['Verify autoloader track readiness, daily maintenance, and multi-level QC status.', 'Load barcoded racks and confirm continuous LIS bi-directional interface connectivity.', 'Monitor analyzer morphologic flags and trigger reflex manual differentials or reference send-outs per protocol.', 'Investigate Westgard QC alerts immediately and hold affected patient batches until resolved.', 'Maintain audit-ready QC, PT, calibration, and competency documentation.'] },
                hem_analyzer: { title: 'Hematology Analyzer Operations', purpose: 'Provide a consistent general workflow for preparing, operating, and reviewing results from the hematology analyzer.', steps: ['Confirm the analyzer is clean, maintained, and ready before use.', 'Run and review required quality controls before patient testing.', 'Check specimen identification, collection quality, and analyzer flags.', 'Review results and resolve unexpected flags before releasing reports.', 'Document maintenance, control review, and corrective actions.'] },
                slide_maker: { title: 'Automatic Slide Maker Operations', purpose: 'Describe a consistent process for preparing blood films with the automatic slide maker.', steps: ['Check that the instrument is clean and the correct consumables are loaded.', 'Confirm slide and specimen identifiers match before starting a run.', 'Inspect completed slides for acceptable labeling and film appearance.', 'Set aside slides with visible preparation problems for review or repeat.', 'Record cleaning, maintenance, and any preparation issues.'] },
                vis_analyzer: { title: 'Visual Slide Analyzer Operations', purpose: 'Provide a general workflow for scanning and reviewing slides with the visual slide analyzer.', steps: ['Confirm the analyzer is clean, ready, and configured for the correct slide type.', 'Check slide identity and condition before loading it for analysis.', 'Review scan quality and any analyzer prompts or classification flags.', 'Refer uncertain or flagged findings for qualified manual review.', 'Document instrument checks, review, and corrective actions.'] },
                spun_hct: { title: 'Spun Hematocrit Operations', purpose: 'Outline safe, consistent preparation and reading of spun hematocrit specimens.', steps: ['Verify patient and specimen identification and mix the sample as required.', 'Fill and seal the capillary tube using the approved safe handling procedure.', 'Balance the centrifuge and operate it using the established settings.', 'Read the packed cell volume using the reader and record the result.', 'Dispose of used capillaries safely and document equipment issues.'] },
                plasma_free_hgb: { title: 'Plasma Free Hemoglobin Operations', purpose: 'Describe a general workflow for preparing and measuring plasma free hemoglobin specimens.', steps: ['Verify specimen identity and acceptability; prepare plasma according to the test procedure.', 'Confirm the analyzer is ready and required blanks, controls, or calibrators are available.', 'Run the specimen using the approved method and record the result with units.', 'Review quality-control status and investigate results that are unexpected or flagged.', 'Document the run, maintenance, and any corrective action.'] }
            };
            const policy = sopPolicies[inst.catalogId] || { title: `${inst.name} Operations`, purpose: `Provide a consistent, safe workflow for preparing, operating, and reviewing results from ${inst.name}.`, steps: ['Confirm the instrument is clean, maintained, and ready for use.', 'Verify specimen identity and suitability before testing.', 'Follow the approved instrument procedure and review quality controls.', 'Review results and address unexpected findings before reporting.', 'Document maintenance, review, and corrective actions.'] };
            document.getElementById('sop-modal-title').textContent = `SOP · ${inst.name}`;
            document.getElementById('sop-instrument-name').textContent = policy.title;
            document.getElementById('sop-document-number').innerHTML = `SOP-${String(ownedInstruments.indexOf(inst) + 1).padStart(3, '0')}<br>Rev. 1.0`;
            document.getElementById('sop-purpose').textContent = policy.purpose;
            const procedureList = document.getElementById('sop-procedure-list');
            procedureList.replaceChildren(...policy.steps.map(step => { const item = document.createElement('li'); item.textContent = step; return item; }));
            updateSopSignOffUI(inst);
            document.getElementById('sop-modal').style.display = 'flex';
        }
        function closeSopModal() { document.getElementById('sop-modal').style.display = 'none'; }
        function signOffSop() {
            const inst = ownedInstruments.find(item => item.id === activeSopInstrumentId);
            if (!inst || inst.sopSigned) return;
            inst.sopSigned = true;
            inst.sopSignedDay = currentDay;
            recordTurnEvent({ category: 'event', severity: 'info', title: `SOP Signed: ${inst.name}`, detail: `Medical Director authorized the Standard Operating Procedure for ${inst.name}.` });
            updateSopSignOffUI(inst);
            if (rosterModal.style.display === 'flex') populateRoster();
            scheduleGameSave();
        }
        function updateSopSignOffUI(inst) {
            if (!inst || !sopSignButton) return;
            const isSigned = Boolean(inst.sopSigned);
            sopSignButton.disabled = isSigned;
            sopSignButton.textContent = isSigned ? 'Signed' : 'Medical Director Sign-Off';
            const signature = document.getElementById('sop-document-signature');
            const documentFooter = signature?.closest('.sop-document-footer');
            if (signature) signature.textContent = isSigned ? `Signed by Medical Director · Day ${inst.sopSignedDay ?? currentDay}` : 'Awaiting Medical Director signature';
            documentFooter?.classList.toggle('signed', isSigned);
        }
        function openLisModal(instId) {
            const inst = ownedInstruments.find(item => item.id === instId);
            if (!inst) return;
            inst.lisMapping ||= { signed: false, signedDay: null, attemptCount: 0, itFixed: false, rows: [], errors: [], reportFormat: 'Medical Director Approved' };
            activeLisInstrumentId = instId;
            lisInstrumentLabel.textContent = inst.name;
            const orderTestEl = document.getElementById('lis-order-test-name');
            const cat = getCatalogItem(inst.catalogId);
            if (orderTestEl) orderTestEl.textContent = cat?.testLabel === 'ESR' ? 'Erythrocyte Sedimentation Rate (ESR)' : 'CBC with Differential';
            renderLisModal(inst);
            lisModal.style.display = 'flex';
        }
        function closeLisModal() { lisModal.style.display = 'none'; }
        function getLisMappingRows(inst) {
            const cat = getCatalogItem(inst?.catalogId);
            if (cat?.testLabel === 'ESR') {
                return [
                    { code: 'ESR-N1', name: 'ESR (Adult Male Normal)', value: '8', units: 'mm/hr', referenceRange: '0–15', flag: '—', criticalAlert: 'None' },
                    { code: 'ESR-N2', name: 'ESR (Adult Female Normal)', value: '14', units: 'mm/hr', referenceRange: '0–20', flag: '—', criticalAlert: 'None' },
                    { code: 'ESR-M1', name: 'ESR (Moderate Elevation)', value: '48', units: 'mm/hr', referenceRange: '0–20', flag: 'H', criticalAlert: 'None' },
                    { code: 'ESR-H1', name: 'ESR (Marked Elevation)', value: '96', units: 'mm/hr', referenceRange: '0–20', flag: 'H', criticalAlert: 'None' },
                    { code: 'ESR-EX', name: 'ESR (Above AMR >130)', value: '>130', units: 'mm/hr', referenceRange: '0–20', flag: 'HH', criticalAlert: 'Marked elevation · Verify' }
                ];
            }
            return [
                { code: 'WBC', name: 'White Blood Cells', value: '7.80', units: '10³/µL', referenceRange: '4.00–10.00', flag: '—', criticalAlert: 'None' },
                { code: 'RBC', name: 'Red Blood Cells', value: '4.62', units: '10⁶/µL', referenceRange: '4.50–5.90', flag: '—', criticalAlert: 'None' },
                { code: 'HGB', name: 'Hemoglobin', value: '14.1', units: 'g/dL', referenceRange: '13.0–17.0', flag: '—', criticalAlert: 'None' },
                { code: 'HCT', name: 'Hematocrit', value: '42.4', units: '%', referenceRange: '39.0–50.0', flag: '—', criticalAlert: 'None' },
                { code: 'PLT', name: 'Platelets', value: '8', units: '10³/µL', referenceRange: '150–450', flag: 'LL', criticalAlert: 'Critical low · CALL' }
            ];
        }
        function runLisMappingTest() {
            const inst = ownedInstruments.find(item => item.id === activeLisInstrumentId);
            if (!inst || inst.lisMapping.signed) return;
            const state = inst.lisMapping;
            const rows = getLisMappingRows(inst);
            state.attemptCount = (state.attemptCount || 0) + 1;
            state.errors = [];
            const shouldInjectError = !state.itFixed && Math.random() < 0.5;
            if (shouldInjectError) {
                const field = ['units', 'referenceRange', 'flag', 'criticalAlert'][Math.floor(Math.random() * 4)];
                const rowIndex = field === 'flag' || field === 'criticalAlert' ? rows.length - 1 : Math.floor(Math.random() * rows.length);
                const row = rows[rowIndex];
                const receivedValues = {
                    units: row.units === 'mm/hr' ? 'mm/min' : (row.code === 'HGB' ? 'mmol/L' : 'cells/µL'),
                    referenceRange: '0.0–999.0',
                    flag: '—',
                    criticalAlert: 'Not transmitted'
                };
                state.errors.push({ rowIndex, field, expected: row[field], received: receivedValues[field] });
                rows[rowIndex].ehr = { ...row, [field]: receivedValues[field] };
            }
            state.rows = rows.map(row => ({ ...row, ehr: row.ehr || { ...row } }));
            state.lastTestDay = currentDay;
            renderLisModal(inst);
            if (rosterModal.style.display === 'flex') populateRoster();
            scheduleGameSave();
        }
        function callLisIT() {
            const inst = ownedInstruments.find(item => item.id === activeLisInstrumentId);
            if (!inst || !inst.lisMapping.errors.length) return;
            inst.lisMapping.itFixed = true;
            inst.lisMapping.itFixDay = currentDay;
            inst.lisMapping.errors = [];
            inst.lisMapping.rows = [];
            renderLisModal(inst);
            if (rosterModal.style.display === 'flex') populateRoster();
            scheduleGameSave();
        }
        function signLisMapping() {
            const inst = ownedInstruments.find(item => item.id === activeLisInstrumentId);
            if (!inst || !inst.lisMapping.rows.length || inst.lisMapping.errors.length) return;
            inst.lisMapping.signed = true;
            inst.lisMapping.signedDay = currentDay;
            recordTurnEvent({ category: 'event', severity: 'info', title: `LIS Mapping Verified: ${inst.name}`, detail: `EHR/LIS 5-message result transmission verified and signed off for ${inst.name}.` });
            renderLisModal(inst);
            populateRoster();
            scheduleGameSave();
        }
        function renderLisModal(inst) {
            const state = inst.lisMapping;
            const rows = state.rows || [];
            const errorsByRow = new Map((state.errors || []).map(error => [error.rowIndex, error]));
            if (!rows.length) {
                lisComparisonBody.innerHTML = '<tr><td colspan="4" class="lis-empty-state">No transmission test run yet.</td></tr>';
                lisTestStatus.className = 'lis-test-status';
                lisTestStatus.textContent = 'Run a mapping test to send five result values from the instrument to the EHR/LIS.';
            } else {
                lisComparisonBody.innerHTML = rows.map((row, index) => {
                    const ehr = row.ehr || row;
                    const error = errorsByRow.get(index);
                    const renderSide = values => `<strong>${values.name}</strong><span class="lis-result-value">${values.value} <b>${values.units}</b></span><small>Ref: ${values.referenceRange}</small><small>Flag: ${values.flag}</small><small class="${values.criticalAlert === 'None' ? '' : 'lis-critical-alert'}">Alert: ${values.criticalAlert}</small>`;
                    return `<tr class="${error ? 'lis-row-error' : ''}"><th scope="row"><strong>${row.code}</strong><small>${row.name}</small></th><td>${renderSide(row)}</td><td>${renderSide(ehr)}</td><td><span class="lis-match-badge ${error ? 'mismatch' : 'match'}">${error ? 'Mismatch' : 'Matched'}</span>${error ? `<small class="lis-mismatch-detail">${error.field} differs</small>` : ''}</td></tr>`;
                }).join('');
                lisTestStatus.className = state.errors.length ? 'lis-test-status lis-test-failed' : 'lis-test-status lis-test-passed';
                lisTestStatus.textContent = state.errors.length
                    ? `Mapping mismatch detected on attempt ${state.attemptCount}. Call IT to correct the interface, then retest before signing.`
                    : `All five results, units, reference ranges, flags, and critical alerts match. Test completed on Day ${state.lastTestDay}.`;
            }
            lisItNote.hidden = !state.itFixed || state.signed;
            lisItNote.textContent = state.itFixed ? `IT corrected the LIS mapping on Day ${state.itFixDay}. Retest to confirm the correction.` : '';
            if (state.signed) {
                lisModalActions.innerHTML = `<span class="lis-signed-note">✓ Signed by Medical Director · Day ${state.signedDay}</span><button class="quiz-back-btn" onclick="closeLisModal()">Close</button>`;
            } else if (state.errors?.length) {
                lisModalActions.innerHTML = '<button class="quiz-back-btn" onclick="closeLisModal()">Close</button><button class="compliance-action lis-it-button" onclick="callLisIT()">Call IT</button>';
            } else if (rows.length) {
                lisModalActions.innerHTML = `<button class="quiz-back-btn" onclick="closeLisModal()">Close</button>${state.itFixed ? '<button class="compliance-action" onclick="runLisMappingTest()">Retest Mapping</button>' : '<button class="compliance-action" onclick="runLisMappingTest()">Test Again</button>'}<button class="compliance-action lis-sign-button" onclick="signLisMapping()">Sign LIS Verification</button>`;
            } else {
                lisModalActions.innerHTML = `<button class="quiz-back-btn" onclick="closeLisModal()">Close</button><button class="compliance-action" onclick="runLisMappingTest()">${state.itFixed ? 'Retest Mapping' : 'Test LIS Mapping'}</button>`;
            }
        }

        function generateWestgardPattern({ mean, sd, rule, parameter }) {
            switch (rule) {
                case '2s':
                    return [
                        mean - (1.2 * sd),
                        mean - (0.8 * sd),
                        mean - (0.3 * sd),
                        mean + (0.7 * sd),
                        mean + (2.3 * sd),
                        mean + (0.5 * sd),
                        mean - (0.2 * sd)
                    ];
                case 'R4s':
                    return [
                        mean + (0.2 * sd),
                        mean - (0.5 * sd),
                        mean + (0.4 * sd),
                        mean - (0.7 * sd),
                        mean + (2.6 * sd),
                        mean - (2.2 * sd),
                        mean + (0.1 * sd)
                    ];
                case 'Drift':
                    return [
                        mean + (0.2 * sd),
                        mean + (0.7 * sd),
                        mean + (1.1 * sd),
                        mean + (1.8 * sd),
                        mean + (2.5 * sd),
                        mean + (3.1 * sd),
                        mean + (3.8 * sd)
                    ];
                case '10x':
                    return Array.from({ length: 11 }, (_, i) => mean + ((0.9 + (i * 0.15)) * sd));
                case '22s':
                    return [
                        mean + (0.2 * sd),
                        mean + (0.6 * sd),
                        mean + (1.0 * sd),
                        mean + (1.4 * sd),
                        mean + (2.5 * sd),
                        mean + (2.9 * sd),
                        mean + (0.8 * sd)
                    ];
                default:
                    return [mean, mean, mean, mean, mean, mean, mean];
            }
        }

        function buildWestgardQuestion({ parameter, mean, sd, rule, prompt, followUpAnswer, followUpOptions, ruleOptions }) {
            return {
                parameter,
                mean,
                sd,
                ruleAnswer: rule,
                ruleOptions,
                prompt,
                followUpQuestion: 'What is the correct follow-up action?',
                followUpAnswer,
                followUpOptions,
                points: generateWestgardPattern({ mean, sd, rule, parameter })
            };
        }

        const westgardQuizBank = [
            buildWestgardQuestion({
                parameter: 'RBC', mean: 5.1, sd: 0.18, rule: '2s',
                prompt: 'The following hematology QC run shows a single RBC value beyond the +2 SD limit. Which Westgard rule was broken?',
                followUpAnswer: 'Repeat the RBC control and verify sample aspiration, lyse reagent integrity, and analyzer carryover before releasing patient results.',
                followUpOptions: [
                    'Repeat the RBC control and verify sample aspiration, lyse reagent integrity, and analyzer carryover before releasing patient results.',
                    'Reject the run and immediately replace the instrument with a backup analyzer.',
                    'Ignore the warning if the next control is acceptable on the same shift.',
                    'Send the patient reports and troubleshoot after the end of the day.'
                ],
                ruleOptions: ['2s', 'R4s', '22s', '10x']
            }),
            buildWestgardQuestion({
                parameter: 'Hemoglobin', mean: 14.2, sd: 0.42, rule: 'R4s',
                prompt: 'Two consecutive control results are separated by more than 4 SD, which indicates a random error pattern. Which Westgard rule was broken?',
                followUpAnswer: 'Reject the run, repeat the control, and inspect the hemoglobin reagent, mixing and tubing for carryover or pipetting error before continuing.',
                followUpOptions: [
                    'Ignore the result because one control is acceptable.',
                    'Reject the run, repeat the control, and inspect the hemoglobin reagent, mixing and tubing for carryover or pipetting error before continuing.',
                    'Continue the run and document it in the monthly QC summary.',
                    'Only perform maintenance if the same error occurs again the next day.'
                ],
                ruleOptions: ['2s', 'R4s', 'Drift', '10x']
            }),
            buildWestgardQuestion({
                parameter: 'WBC', mean: 7.8, sd: 0.32, rule: 'Drift',
                prompt: 'The plot shows a sustained trend in the same direction across six consecutive control measurements. Which Westgard rule was broken?',
                followUpAnswer: 'Check WBC reagent concentration and storage, remix or replace the reagent, and verify analyzer maintenance before releasing results.',
                followUpOptions: [
                    'Document it and keep running without action.',
                    'Repeat the control once and ignore it.',
                    'Check WBC reagent concentration and storage, remix or replace the reagent, and verify analyzer maintenance before releasing results.',
                    'Continue using the reagent until the next monthly QC review.'
                ],
                ruleOptions: ['2s', 'Drift', 'R4s', '10x']
            }),
            buildWestgardQuestion({
                parameter: 'RBC', mean: 5.1, sd: 0.18, rule: '10x',
                prompt: 'Ten consecutive control values remain on the same side of the mean. Which Westgard rule was broken?',
                followUpAnswer: 'Investigate systematic bias in the RBC channel, verify calibration and reagent lot, and perform analyzer maintenance before resuming patient testing.',
                followUpOptions: [
                    'Ignore it because the values stayed within 2 SD.',
                    'Repeat the run only once and continue.',
                    'Investigate systematic bias in the RBC channel, verify calibration and reagent lot, and perform analyzer maintenance before resuming patient testing.',
                    'Call the manufacturer and ignore the problem until next month.'
                ],
                ruleOptions: ['2s', 'R4s', '10x', 'Drift']
            }),
            buildWestgardQuestion({
                parameter: 'Hemoglobin', mean: 14.2, sd: 0.42, rule: '22s',
                prompt: 'Two consecutive control values both exceed +2 SD on the same side of the mean. Which Westgard rule was broken?',
                followUpAnswer: 'Reject the run and investigate systematic error in the hemoglobin channel, including reagent integrity, calibration, and analyzer maintenance.',
                followUpOptions: [
                    'Ignore the finding if the other control remains normal.',
                    'Document it and continue until end of shift.',
                    'Reject the run and investigate systematic error in the hemoglobin channel, including reagent integrity, calibration, and analyzer maintenance.',
                    'Only check the lot number after the next QC event.'
                ],
                ruleOptions: ['22s', '2s', 'Drift', 'R4s']
            })
        ];

        const quizState = {
            module: 'menu',
            questionIndex: 0,
            completedModules: []
        };

        function upsertQuizResult(moduleName, score, possible) {
            const existing = quizState.completedModules.find(item => item.module === moduleName);
            if (existing) {
                existing.score = score;
                existing.possible = possible;
                scheduleGameSave();
                return;
            }
            quizState.completedModules.push({ module: moduleName, score, possible });
            scheduleGameSave();
        }

        function getQuizSummaryMarkup() {
            const totalScore = quizState.completedModules.reduce((sum, item) => sum + item.score, 0);
            const totalPossible = quizState.completedModules.reduce((sum, item) => sum + item.possible, 0);
            const modulesTaken = quizState.completedModules.length ? quizState.completedModules.map(item => `${item.module} (${item.score}/${item.possible})`).join(', ') : 'No quizzes completed yet';
            return `
                <div class="quiz-summary-panel">
                    <div class="quiz-summary-header">Quiz Summary</div>
                    <div class="quiz-summary-score">${totalScore} / ${totalPossible || 0}</div>
                    <div class="quiz-summary-header">Quizzes Taken</div>
                    <ul class="quiz-summary-list"><li>${modulesTaken}</li></ul>
                </div>
            `;
        }

        function buildWestgardChartSvg(question) {
            const values = question.points;
            const mean = question.mean;
            const sd = question.sd;
            const width = 640;
            const height = 290;
            const margin = { top: 18, right: 28, bottom: 34, left: 58 };
            const graphWidth = width - margin.left - margin.right;
            const graphHeight = height - margin.top - margin.bottom;
            const minValue = mean - (3 * sd);
            const maxValue = mean + (3 * sd);
            const yFor = (val) => margin.top + graphHeight - (((val - minValue) / (maxValue - minValue || 1)) * graphHeight);
            const xFor = (index) => margin.left + (index / Math.max(values.length - 1, 1)) * graphWidth;

            const controlLines = [-3, -2, -1, 0, 1, 2, 3].map(offset => {
                const value = mean + (offset * sd);
                const y = yFor(value);
                const isMean = offset === 0;
                return `
                    <line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="${isMean ? '#f8fafc' : 'rgba(148, 163, 184, 0.5)'}" stroke-dasharray="5 5" stroke-width="${isMean ? 1.4 : 1}" />
                    <text x="${width - margin.right - 8}" y="${y - 6}" fill="${isMean ? '#f8fafc' : '#94a3b8'}" font-size="10" text-anchor="end">${offset >= 0 ? '+' : ''}${offset} SD ${value.toFixed(2)}</text>
                `;
            }).join('');

            const points = values.map((value, index) => {
                const x = xFor(index);
                const y = yFor(value);
                return `
                    <circle cx="${x}" cy="${y}" r="5" fill="#4ade80" stroke="#f8fafc" stroke-width="1.2" />
                    <text x="${x}" y="${height - 8}" fill="#94a3b8" font-size="9" text-anchor="middle">${index + 1}</text>
                `;
            }).join('');

            return `
                <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
                    <rect x="0" y="0" width="${width}" height="${height}" fill="rgba(15,23,42,0.9)" rx="8"/>
                    <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${height - margin.bottom}" stroke="#e2e8f0" />
                    <line x1="${margin.left}" y1="${height - margin.bottom}" x2="${width - margin.right}" y2="${height - margin.bottom}" stroke="#e2e8f0" />
                    ${controlLines}
                    ${points}
                    <text x="${width / 2}" y="${height - 4}" fill="#94a3b8" font-size="11" text-anchor="middle">Control run</text>
                    <text x="16" y="${height / 2}" fill="#94a3b8" font-size="11" transform="rotate(-90 16 ${height / 2})" text-anchor="middle">Result</text>
                </svg>
            `;
        }

        function renderQuizMenu() {
            const container = document.getElementById('quiz-modal-content');
            container.innerHTML = `
                ${getQuizSummaryMarkup()}
                <div class="quiz-mode-list">
                    <button class="quiz-mode-btn" onclick="launchQuizOption('qc')">QC</button>
                    <button class="quiz-mode-btn" onclick="launchQuizOption('verification')">Verification</button>
                    <button class="quiz-mode-btn" onclick="launchQuizOption('clia')">CLIA</button>
                </div>
            `;
        }

        function renderQuizModule(moduleName) {
            const container = document.getElementById('quiz-modal-content');
            if (moduleName === 'qc') {
                const question = westgardQuizBank[quizState.questionIndex];
                const isRuleAnswered = question.ruleAnswered;
                const isFollowUpAnswered = question.followUpAnswered;
                const ruleButtons = question.ruleOptions.map(option => {
                    const selected = question.ruleSelected === option;
                    let classes = 'quiz-option';
                    if (isRuleAnswered) {
                        if (option === question.ruleAnswer) classes += ' correct';
                        else if (selected) classes += ' wrong';
                    }
                    return `<button class="${classes}" onclick="selectQcRule('${option}')">${option}</button>`;
                }).join('');

                const followUpButtons = question.followUpOptions.map(option => {
                    const selected = question.followUpSelected === option;
                    let classes = 'quiz-option';
                    if (isFollowUpAnswered) {
                        if (option === question.followUpAnswer) classes += ' correct';
                        else if (selected) classes += ' wrong';
                    }
                    return `<button class="${classes}" onclick="selectQcFollowUp('${option}')">${option}</button>`;
                }).join('');

                const followUpMarkup = question.ruleAnswered ? `
                    <div class="quiz-question" style="margin-top: 8px;">${question.followUpQuestion}</div>
                    <div class="quiz-answer-grid" style="margin-top: 10px;">${followUpButtons}</div>
                ` : '';

                let feedbackMarkup = '';
                if (question.ruleAnswered && !question.ruleCorrect) {
                    feedbackMarkup = `<div class="quiz-feedback error">Incorrect. The correct rule was <strong>${question.ruleAnswer}</strong>. Review the control pattern and continue to the follow-up question.</div>`;
                } else if (question.ruleAnswered && question.ruleCorrect) {
                    feedbackMarkup = `<div class="quiz-feedback success">Correct. The pattern matches ${question.ruleAnswer}. Continue to the follow-up question.</div>`;
                }

                if (question.followUpAnswered && question.followUpCorrect) {
                    feedbackMarkup += `<div class="quiz-feedback success" style="margin-top: 12px;">Correct follow-up action: ${question.followUpAnswer}</div>`;
                } else if (question.followUpAnswered && !question.followUpCorrect) {
                    feedbackMarkup += `<div class="quiz-feedback error" style="margin-top: 12px;">The correct follow-up action is: ${question.followUpAnswer}</div>`;
                }

                let nextButton = '';
                if (question.followUpAnswered) {
                    nextButton = `<button class="quiz-next-btn" onclick="advanceQcQuestion()">Next Question</button>`;
                }

                container.innerHTML = `
                    <div class="quiz-header-row">
                        <div class="quiz-progress">QC Quiz • Question ${quizState.questionIndex + 1} of ${westgardQuizBank.length}</div>
                        <button class="quiz-back-btn" onclick="renderQuizMenu()">Back</button>
                    </div>
                    <div class="quiz-card">
                        <div class="quiz-question"><strong>${question.parameter}</strong> • ${question.prompt}</div>
                        <div class="quiz-chart-wrap">${buildWestgardChartSvg(question)}</div>
                        <div class="quiz-question">Which rule was broken?</div>
                        <div class="quiz-answer-grid">${ruleButtons}</div>
                        ${feedbackMarkup}
                        ${followUpMarkup}
                        ${nextButton}
                    </div>
                `;
                return;
            }

            if (moduleName === 'verification') {
                const question = {
                    prompt: 'Which statement is correct before an instrument is released for routine clinical testing?',
                    answers: [
                        'Verification must confirm accuracy, precision, reportable range, and reference intervals per CLIA expectations.',
                        'Only the instrument serial number needs to be checked before putting it online.',
                        'The instrument can be used after a single control run.',
                        'Only QC review is required before routine use.'
                    ],
                    correct: 'Verification must confirm accuracy, precision, reportable range, and reference intervals per CLIA expectations.'
                };
                container.innerHTML = `
                    <div class="quiz-header-row">
                        <div class="quiz-progress">Verification Quiz</div>
                        <button class="quiz-back-btn" onclick="renderQuizMenu()">Back</button>
                    </div>
                    <div class="quiz-card">
                        <div class="quiz-question">${question.prompt}</div>
                        <div class="quiz-answer-grid" style="margin-top: 12px;">
                            ${question.answers.map(answer => `<button class="quiz-option" onclick="showVerificationResult('${answer}')">${answer}</button>`).join('')}
                        </div>
                    </div>
                `;
                return;
            }

            if (moduleName === 'clia') {
                const question = {
                    prompt: 'Which CLIA concept is most important before bringing a hematology analyzer into clinical service?',
                    answers: [
                        'Confirming the instrument meets verification standards for accuracy, precision, analytical range, and reference intervals.',
                        'Only documenting annual maintenance.',
                        'Waiting for a single pass on the next QC event.',
                        'Installing the instrument and starting patient testing immediately.'
                    ],
                    correct: 'Confirming the instrument meets verification standards for accuracy, precision, analytical range, and reference intervals.'
                };
                container.innerHTML = `
                    <div class="quiz-header-row">
                        <div class="quiz-progress">CLIA Quiz</div>
                        <button class="quiz-back-btn" onclick="renderQuizMenu()">Back</button>
                    </div>
                    <div class="quiz-card">
                        <div class="quiz-question">${question.prompt}</div>
                        <div class="quiz-answer-grid" style="margin-top: 12px;">
                            ${question.answers.map(answer => `<button class="quiz-option" onclick="showCliaResult('${answer}')">${answer}</button>`).join('')}
                        </div>
                    </div>
                `;
            }
        }

        function selectQcRule(option) {
            const question = westgardQuizBank[quizState.questionIndex];
            if (question.ruleAnswered) return;
            question.ruleSelected = option;
            question.ruleAnswered = true;
            question.ruleCorrect = option === question.ruleAnswer;
            renderQuizModule('qc');
        }

        function selectQcFollowUp(option) {
            const question = westgardQuizBank[quizState.questionIndex];
            if (question.followUpAnswered) return;
            question.followUpSelected = option;
            question.followUpAnswered = true;
            question.followUpCorrect = option === question.followUpAnswer;
            renderQuizModule('qc');
        }

        function finalizeQcQuiz() {
            const score = westgardQuizBank.reduce((total, question) => total + ((question.ruleCorrect ? 1 : 0) + (question.followUpCorrect ? 1 : 0)), 0);
            const possible = westgardQuizBank.length * 2;
            upsertQuizResult('QC', score, possible);
            const container = document.getElementById('quiz-modal-content');
            container.innerHTML = `
                <div class="quiz-header-row">
                    <div class="quiz-progress">QC Quiz Complete</div>
                    <button class="quiz-back-btn" onclick="renderQuizMenu()">Back</button>
                </div>
                <div class="quiz-card">
                    <div class="quiz-summary-panel" style="margin-bottom:0;">
                        <div class="quiz-summary-header">Final Score</div>
                        <div class="quiz-summary-score">${score} / ${possible}</div>
                        <div class="quiz-summary-header">Quizzes Taken</div>
                        <ul class="quiz-summary-list"><li>${quizState.completedModules.map(item => `${item.module} (${item.score}/${item.possible})`).join('</li><li>')}</li></ul>
                    </div>
                    <button class="quiz-next-btn" onclick="renderQuizMenu()">Return to Quiz Menu</button>
                </div>
            `;
        }

        function advanceQcQuestion() {
            const isLastQuestion = quizState.questionIndex === westgardQuizBank.length - 1;
            if (isLastQuestion) {
                finalizeQcQuiz();
                return;
            }
            const nextIndex = quizState.questionIndex + 1;
            quizState.questionIndex = nextIndex;
            westgardQuizBank[quizState.questionIndex].ruleAnswered = false;
            westgardQuizBank[quizState.questionIndex].ruleSelected = null;
            westgardQuizBank[quizState.questionIndex].ruleCorrect = false;
            westgardQuizBank[quizState.questionIndex].followUpAnswered = false;
            westgardQuizBank[quizState.questionIndex].followUpSelected = null;
            westgardQuizBank[quizState.questionIndex].followUpCorrect = false;
            renderQuizModule('qc');
        }

        function showVerificationResult(answer) {
            const correct = 'Verification must confirm accuracy, precision, reportable range, and reference intervals per CLIA expectations.';
            const isCorrect = answer === correct;
            upsertQuizResult('Verification', isCorrect ? 1 : 0, 1);
            const container = document.getElementById('quiz-modal-content');
            const statusClass = isCorrect ? 'success' : 'error';
            const message = isCorrect ? 'Correct. Before an instrument is released for routine testing, it must be verified against the required performance characteristics.' : `Incorrect. The correct answer is: ${correct}`;
            container.innerHTML = `
                <div class="quiz-header-row">
                    <div class="quiz-progress">Verification Quiz</div>
                    <button class="quiz-back-btn" onclick="renderQuizMenu()">Back</button>
                </div>
                <div class="quiz-card">
                    <div class="quiz-feedback ${statusClass}">${message}</div>
                    <button class="quiz-next-btn" onclick="renderQuizMenu()">Return to Menu</button>
                </div>
            `;
        }

        function showCliaResult(answer) {
            const correct = 'Confirming the instrument meets verification standards for accuracy, precision, analytical range, and reference intervals.';
            const isCorrect = answer === correct;
            upsertQuizResult('CLIA', isCorrect ? 1 : 0, 1);
            const container = document.getElementById('quiz-modal-content');
            const statusClass = isCorrect ? 'success' : 'error';
            const message = isCorrect ? 'Correct. CLIA requires verification of analytical performance before clinical use.' : `Incorrect. The correct answer is: ${correct}`;
            container.innerHTML = `
                <div class="quiz-header-row">
                    <div class="quiz-progress">CLIA Quiz</div>
                    <button class="quiz-back-btn" onclick="renderQuizMenu()">Back</button>
                </div>
                <div class="quiz-card">
                    <div class="quiz-feedback ${statusClass}">${message}</div>
                    <button class="quiz-next-btn" onclick="renderQuizMenu()">Return to Menu</button>
                </div>
            `;
        }

        function openQuizMode() { const quizModal = document.getElementById('quiz-modal'); quizModal.style.display = 'flex'; renderQuizMenu(); }
        function closeQuizMode() { document.getElementById('quiz-modal').style.display = 'none'; }
        function launchQuizOption(option) {
            quizState.module = option;
            renderQuizModule(option);
        }

        function ensurePtArchive(instData) {
            if (!instData.ptHistory) instData.ptHistory = [];
            if (!instData.ptCurrent) instData.ptCurrent = null;
            if (!instData.ptDueDay && instData.verificationDate) {
                instData.ptDueDay = instData.verificationDate + 120;
            }
        }

        function createPtReport(instData) {
            const analytes = getInstrumentAnalytes(instData);
            return {
                id: `pt-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
                day: currentDay,
                dateLabel: new Date(2026, 0, currentDay).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                status: 'Pass',
                rows: analytes.map(analyte => {
                    const refMean = analyte.target;
                    const ourResult = analyte.target + ((Math.random() - 0.5) * analyte.sd * 1.1);
                    const pass = Math.abs(ourResult - refMean) <= analyte.sd * 1.5;
                    const digits = analyte.key === 'Platelets' || analyte.key === 'Hemoglobin' || analyte.key.startsWith('ESR') ? 1 : 2;
                    return {
                        analyte: analyte.label,
                        referenceMean: Number(refMean.toFixed(digits)),
                        ourResult: Number(ourResult.toFixed(digits)),
                        result: pass ? 'Pass' : 'Fail'
                    };
                })
            };
        }

        function buildPtArchiveNav(instData, activeReportId) {
            ensurePtArchive(instData);
            if (!instData.ptHistory || !instData.ptHistory.length) return '';
            const entries = [...instData.ptHistory].sort((a, b) => a.day - b.day);
            return `
                <div class="qc-month-tabs">
                    ${entries.map(report => `
                        <button class="qc-month-btn ${report.id === activeReportId ? 'active' : ''}" onclick="openArchivedPt('${instData.id}', '${report.id}')">
                            <span class="qc-month-name">${report.dateLabel}</span>
                            <span class="qc-month-status ${report.status === 'Fail' ? 'out' : 'in'}">${report.status}</span>
                        </button>
                    `).join('')}
                </div>
            `;
        }

        function renderPtReportBody(instData, report, allowDecision = true) {
            const statusBadge = report.status === 'Pass' ? '<span class="pt-status-badge pt-status-pass">Pass</span>' : '<span class="pt-status-badge pt-status-fail">Fail</span>';
            const rows = report.rows.map(row => `
                <tr>
                    <td>${row.analyte}</td>
                    <td>${row.referenceMean}</td>
                    <td>${row.ourResult}</td>
                    <td>${row.result}</td>
                </tr>
            `).join('');
            const decisionButtons = allowDecision ? `
                <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:18px;">
                    <button class="btn-reject" onclick="markPtResult('${instData.id}', 'Fail')">Mark Fail</button>
                    <button class="btn-accept" onclick="markPtResult('${instData.id}', 'Pass')">Mark Pass</button>
                </div>
            ` : '';

            return `
                <div class="pt-report-header">
                    <h3>${instData.name}</h3>
                    ${statusBadge}
                </div>
                <div class="pt-summary-grid">
                    <div class="pt-summary-card">
                        <div class="label">Instrument</div>
                        <div class="value">${instData.name}</div>
                    </div>
                    <div class="pt-summary-card">
                        <div class="label">Reference Lab Mean</div>
                        <div class="value">${report.rows[0].referenceMean}</div>
                    </div>
                    <div class="pt-summary-card">
                        <div class="label">PT Date</div>
                        <div class="value">${report.dateLabel}</div>
                    </div>
                </div>
                <table class="pt-report-table">
                    <thead>
                        <tr>
                            <th>Analyte</th>
                            <th>Reference Mean</th>
                            <th>Our Laboratory</th>
                            <th>Result</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
                ${decisionButtons}
                <p class="pt-note">Reference means are the target values from the proficiency program. By default, the PT report is considered a pass until the user marks the final result as pass or fail.</p>
            `;
        }

        function markPtResult(instId, result) {
            const instData = ownedInstruments.find(i => i.id === instId);
            if (!instData) return;
            ensurePtArchive(instData);
            if (!instData.ptCurrent) {
                instData.ptCurrent = createPtReport(instData);
            }
            instData.ptCurrent.status = result;
            instData.ptCurrent.rows = instData.ptCurrent.rows.map(row => ({
                ...row,
                result
            }));
            instData.ptHistory.push({ ...instData.ptCurrent, archivedAt: Date.now() });
            instData.ptCurrent = null;
            instData.pt = result;
            instData.ptDueDay = currentDay + 120;
            populateRoster();
            scheduleGameSave();
            openPtModal(instId);
        }

        function openArchivedPt(instId, reportId) {
            const instData = ownedInstruments.find(i => i.id === instId);
            if (!instData) return;
            ensurePtArchive(instData);
            const report = (instData.ptHistory || []).find(entry => entry.id === reportId);
            if (!report) return;
            const archiveNav = buildPtArchiveNav(instData, reportId);
            document.getElementById('pt-modal-content').innerHTML = `${archiveNav}${renderPtReportBody(instData, report, false)}`;
            document.getElementById('pt-modal').style.display = 'flex';
        }

        function handlePtButtonClick(instId) {
            const instData = ownedInstruments.find(i => i.id === instId);
            if (!instData) return;
            document.getElementById('pt-status-instrument').textContent = instData.name;
            const card = document.getElementById('pt-enrollment-card');
            if (instData.ptEnrolled) {
                card.innerHTML = `<span class="pt-enrollment-state enrolled">✓ ${instData.name} enrolled in PT</span><p>This instrument has an active proficiency testing enrollment.</p>`;
            } else {
                card.innerHTML = `<span class="pt-enrollment-state not-enrolled">${instData.name} not enrolled in PT</span><p>Purchase PT for ${instData.name} from the Procedure Catalogue to enroll this instrument.</p><button class="compliance-action" onclick="closePtStatusModal(); openPtEnrollmentCatalogue()">Open Procedure Catalogue</button>`;
            }
            document.getElementById('pt-status-modal').style.display = 'flex';
        }
        function closePtStatusModal() {
            document.getElementById('pt-status-modal').style.display = 'none';
        }
        function openPtEnrollmentCatalogue() {
            openShop();
            openShopSegment('compliance');
        }

        function openPtModal(instId) {
            const instData = ownedInstruments.find(i => i.id === instId);
            if (!instData) return;
            ensurePtArchive(instData);

            const dueDay = instData.ptDueDay ?? (instData.verificationDate ? instData.verificationDate + 120 : currentDay + 120);
            if (currentDay < dueDay) {
                if (instData.ptHistory && instData.ptHistory.length) {
                    const archiveNav = buildPtArchiveNav(instData, null);
                    document.getElementById('pt-modal-content').innerHTML = `${archiveNav}<div class="pt-note">No new PT is currently available. Archived PT results are listed above.</div>`;
                } else {
                    document.getElementById('pt-modal-content').innerHTML = '<div class="pt-note">No PT is currently available. Archived PT results will appear here once completed.</div>';
                }
                document.getElementById('pt-modal').style.display = 'flex';
                return;
            }

            if (!instData.ptCurrent) {
                instData.ptCurrent = createPtReport(instData);
            }
            instData.ptCurrent.status = 'Pass';
            instData.ptCurrent.rows = instData.ptCurrent.rows.map(row => ({ ...row, result: 'Pass' }));
            document.getElementById('pt-modal-content').innerHTML = `${buildPtArchiveNav(instData, null)}${renderPtReportBody(instData, instData.ptCurrent, true)}`;
            document.getElementById('pt-modal').style.display = 'flex';
        }

        function getInstrumentAnalytes(inst) {
            const catalogData = getCatalogItem(inst?.catalogId);
            if (catalogData?.testLabel === 'ESR') {
                return [
                    { key: 'ESR_Normal', label: 'ESR Normal Control (mm/hr)', target: 10.0, sd: 1.5 },
                    { key: 'ESR_Abnormal', label: 'ESR Abnormal Control (mm/hr)', target: 54.0, sd: 3.5 }
                ];
            }
            if (catalogData) {
                return [
                    { key: 'RBC', label: 'RBC', target: 5.1, sd: 0.18 },
                    { key: 'WBC', label: 'WBC', target: 7.8, sd: 0.32 },
                    { key: 'Platelets', label: 'Platelets', target: 250, sd: 10 },
                    { key: 'Hemoglobin', label: 'Hemoglobin', target: 14.2, sd: 0.42 }
                ];
            }
            return [{ key: 'QC', label: 'QC', target: 100, sd: 2.5 }];
        }
        function ensureQcHistory(inst) {
            if (!inst.qcHistory) inst.qcHistory = {};
            const analytes = getInstrumentAnalytes(inst);
            analytes.forEach(analyte => {
                if (!inst.qcHistory[analyte.key]) inst.qcHistory[analyte.key] = [];
            });
        }
        const qcMonthLengths = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

        function getQcDateFromDay(dayNumber) {
            let remaining = dayNumber;
            let year = 2026;
            let monthIndex = 0;
            while (remaining > qcMonthLengths[monthIndex]) {
                remaining -= qcMonthLengths[monthIndex];
                monthIndex += 1;
                if (monthIndex >= 12) {
                    monthIndex = 0;
                    year += 1;
                }
            }
            return {
                year,
                monthIndex,
                monthKey: `${year}-${String(monthIndex + 1).padStart(2, '0')}`,
                dayOfMonth: remaining,
                monthLabel: new Date(year, monthIndex, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
            };
        }

        function getCurrentQcMonthKey() {
            return getQcDateFromDay(currentDay).monthKey;
        }

        function generateNormalQcValue(mean, sd) {
            const u1 = Math.max(Number.MIN_VALUE, Math.random());
            const u2 = Math.random();
            const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
            return mean + (z0 * sd);
        }

        function addDailyQcPointForInstrument(inst) {
            ensureQcHistory(inst);
            const analytes = getInstrumentAnalytes(inst);
            const qcDate = getQcDateFromDay(currentDay);
            analytes.forEach(analyte => {
                const series = inst.qcHistory[analyte.key];
                const value = generateNormalQcValue(analyte.target, analyte.sd);
                const boundedValue = Math.min(Math.max(value, analyte.target - (3 * analyte.sd)), analyte.target + (3 * analyte.sd));
                series.push({
                    day: qcDate.dayOfMonth,
                    date: new Date(qcDate.year, qcDate.monthIndex, qcDate.dayOfMonth).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                    monthKey: qcDate.monthKey,
                    value: Number(boundedValue.toFixed(analyte.key === 'Platelets' || analyte.key === 'Hemoglobin' ? 1 : 2))
                });
            });
        }

        function buildLeveyJenningsSVG(series, analyte) {
            const values = series.map(p => p.value);
            const minValue = Math.min(...values, analyte.target - (3 * analyte.sd));
            const maxValue = Math.max(...values, analyte.target + (3 * analyte.sd));
            const margin = { top: 20, right: 20, bottom: 40, left: 60 };
            const width = 860;
            const height = 300;
            const graphWidth = width - margin.left - margin.right;
            const graphHeight = height - margin.top - margin.bottom;
            const xFor = (index) => margin.left + (series.length === 1 ? graphWidth / 2 : (index / Math.max(series.length - 1, 1)) * graphWidth);
            const yFor = (value) => margin.top + graphHeight - (((value - minValue) / Math.max(maxValue - minValue, 1)) * graphHeight);
            const meanY = yFor(analyte.target);
            const formatValue = (v) => Number(v).toFixed(analyte.key === 'Platelets' || analyte.key === 'Hemoglobin' ? 1 : 2);
            const controlLevels = [
                { label: '-3 SD', value: analyte.target - (3 * analyte.sd), color: '#f87171', side: 'left' },
                { label: '-2 SD', value: analyte.target - (2 * analyte.sd), color: '#fbbf24', side: 'left' },
                { label: '-1 SD', value: analyte.target - (1 * analyte.sd), color: '#38bdf8', side: 'left' },
                { label: 'Mean', value: analyte.target, color: '#f8fafc', side: 'right' },
                { label: '+1 SD', value: analyte.target + (1 * analyte.sd), color: '#38bdf8', side: 'right' },
                { label: '+2 SD', value: analyte.target + (2 * analyte.sd), color: '#fbbf24', side: 'right' },
                { label: '+3 SD', value: analyte.target + (3 * analyte.sd), color: '#f87171', side: 'right' }
            ];

            const grid = Array.from({ length: 6 }, (_, i) => {
                const y = margin.top + (i / 5) * graphHeight;
                return `<line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="rgba(148,163,184,0.18)" />`;
            }).join('');

            const lines = controlLevels.map(level => {
                const y = yFor(level.value);
                const x = level.side === 'left' ? margin.left + 4 : width - margin.right - 4;
                const anchor = level.side === 'left' ? 'start' : 'end';
                const displayValue = formatValue(level.value);
                return `
                    <line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="${level.color}" stroke-dasharray="4 4" stroke-width="1" />
                    <text x="${x}" y="${y - 6}" fill="${level.color}" font-size="11" text-anchor="${anchor}">${level.label} (${displayValue})</text>
                `;
            }).join('');

            const dataPoints = series.map((point, index) => {
                const x = xFor(index);
                const y = yFor(point.value);
                return `
                    <g>
                        <circle cx="${x}" cy="${y}" r="4.5" fill="#4ade80" stroke="#f8fafc" stroke-width="1" />
                        <text x="${x}" y="${height - 15}" text-anchor="middle" font-size="9" fill="#94a3b8">${point.day}</text>
                    </g>
                `;
            }).join('');

            return `
                <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
                    ${grid}
                    ${lines}
                    <line x1="${margin.left}" y1="${meanY}" x2="${width - margin.right}" y2="${meanY}" stroke="#f8fafc" stroke-width="1.2" stroke-dasharray="6 6" />
                    <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${height - margin.bottom}" stroke="#e2e8f0" />
                    <line x1="${margin.left}" y1="${height - margin.bottom}" x2="${width - margin.right}" y2="${height - margin.bottom}" stroke="#e2e8f0" />
                    ${dataPoints}
                    <text x="${width / 2}" y="${height - 2}" text-anchor="middle" fill="#94a3b8" font-size="11">Day</text>
                    <text x="18" y="${height / 2}" fill="#94a3b8" font-size="11" transform="rotate(-90 18 ${height / 2})" text-anchor="middle">Value</text>
                </svg>
            `;
        }

        function getQcMonthLabel(monthKey) {
            if (!monthKey) return 'Current';
            const [year, month] = monthKey.split('-').map(Number);
            return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        }

        function getQcMonthKeys(instData) {
            if (!instData || !instData.qcHistory) return [];
            const keys = new Set();
            Object.values(instData.qcHistory).forEach(series => {
                (series || []).forEach(point => {
                    if (point.monthKey) keys.add(point.monthKey);
                });
            });
            const currentMonthKey = getCurrentQcMonthKey();
            if (currentMonthKey) keys.add(currentMonthKey);
            return Array.from(keys).sort();
        }

        function getSeriesForQcMonth(series, monthKey) {
            if (!Array.isArray(series)) return [];
            return series.filter(point => point.monthKey === monthKey);
        }

        function getQcMonthStatus(instData, monthKey) {
            if (!instData || !instData.qcHistory) return 'In Control';
            const analytes = getInstrumentAnalytes(instData);
            for (const analyte of analytes) {
                const series = getSeriesForQcMonth(instData.qcHistory[analyte.key] || [], monthKey);
                for (const point of series) {
                    if (point.value < analyte.target - (2 * analyte.sd) || point.value > analyte.target + (2 * analyte.sd)) {
                        return 'Out of Control';
                    }
                }
            }
            return 'In Control';
        }

        function buildQcMonthNav(instData, activeMonthKey) {
            const monthKeys = getQcMonthKeys(instData);
            if (!monthKeys.length) return '';
            const selectedMonth = activeMonthKey || monthKeys[monthKeys.length - 1];
            const buttons = monthKeys.map(monthKey => {
                const status = getQcMonthStatus(instData, monthKey);
                const statusClass = status === 'Out of Control' ? 'out' : 'in';
                return `
                    <button class="qc-month-btn ${monthKey === selectedMonth ? 'active' : ''}" onclick="selectQcMonth('${instData.id}', '${monthKey}')">
                        <span class="qc-month-name">${getQcMonthLabel(monthKey)}</span>
                        <span class="qc-month-status ${statusClass}">${status}</span>
                    </button>
                `;
            }).join('');
            return `<div class="qc-month-tabs">${buttons}</div>`;
        }

        function buildQcAnalyteTabs(instData, monthKey, selectedKey) {
            const analytes = getInstrumentAnalytes(instData);
            const targetKey = selectedKey || analytes[0].key;
            return `
                <div class="qc-analyte-tabs">
                    ${analytes.map(analyte => `
                        <button class="qc-analyte-btn ${analyte.key === targetKey ? 'active' : ''}" onclick="selectQcAnalyte('${instData.id}', '${monthKey}', '${analyte.key}')">
                            ${analyte.label}
                        </button>
                    `).join('')}
                </div>
            `;
        }

        function buildPeerGroupComparison(analyte, series) {
            const peerLabs = 200;
            const observedMean = series.length ? calcMean(series.map(point => point.value)) : analyte.target;
            const peerMean = analyte.target;
            const peerSD = analyte.sd * 1.25;
            const sdi = Number(Math.min(1.95, Math.max(-1.95, ((observedMean - peerMean) / peerSD) * 0.8)).toFixed(2));
            const cv = Number(((peerSD / peerMean) * 100).toFixed(2));
            const cvi = Number(Math.min(1.95, Math.max(-1.95, sdi * 0.8)).toFixed(2));

            return {
                labs: peerLabs,
                mean: Number(peerMean.toFixed(analyte.key === 'Platelets' || analyte.key === 'Hemoglobin' ? 1 : 2)),
                sd: Number(peerSD.toFixed(analyte.key === 'Platelets' || analyte.key === 'Hemoglobin' ? 1 : 2)),
                sdi,
                cv,
                cvi
            };
        }

        function renderQcMonthCards(instData, monthKey, selectedKey = null) {
            const analytes = getInstrumentAnalytes(instData);
            const activeKey = selectedKey || analytes[0].key;
            const analyte = analytes.find(item => item.key === activeKey) || analytes[0];
            const series = getSeriesForQcMonth(instData.qcHistory[analyte.key] || [], monthKey);
            const logHtml = series.length ? series.map(point => `<li>${point.date}: ${point.value.toFixed(analyte.key === 'Platelets' || analyte.key === 'Hemoglobin' ? 1 : 2)}</li>`).join('') : '<li>No data for this month</li>';
            const peer = buildPeerGroupComparison(analyte, series);
            return `
                <div class="qc-single-panel">
                    ${buildQcAnalyteTabs(instData, monthKey, analyte.key)}
                    <div class="qc-chart-card single-chart-card">
                        <h3>${analyte.label}</h3>
                        ${buildLeveyJenningsSVG(series, analyte)}
                        <div class="qc-log"><strong>Daily log:</strong><ul>${logHtml}</ul></div>
                        <div class="qc-peer-group">
                            <h4>Peer Group Comparison</h4>
                            <div class="qc-peer-grid">
                                <div><span>Other Labs</span><strong>${peer.labs}</strong></div>
                                <div><span>Mean</span><strong>${peer.mean}</strong></div>
                                <div><span>SD</span><strong>${peer.sd}</strong></div>
                                <div><span>SDI</span><strong>${peer.sdi}</strong></div>
                                <div><span>CV</span><strong>${peer.cv}%</strong></div>
                                <div><span>CVI</span><strong>${peer.cvi}</strong></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        function selectQcMonth(instId, monthKey) {
            const instData = ownedInstruments.find(i => i.id === instId);
            if (!instData || !monthKey) return;
            ensureQcHistory(instData);
            const selectedKey = getInstrumentAnalytes(instData)[0].key;
            qcModalTitle.textContent = `${instData.name} - Levey-Jennings QC`;
            const archiveNav = buildQcMonthNav(instData, monthKey);
            const cards = renderQcMonthCards(instData, monthKey, selectedKey);
            qcModalContent.innerHTML = `${archiveNav}<div class="qc-chart-container">${cards}</div>`;
        }

        function selectQcAnalyte(instId, monthKey, analyteKey) {
            const instData = ownedInstruments.find(i => i.id === instId);
            if (!instData || !monthKey) return;
            ensureQcHistory(instData);
            qcModalTitle.textContent = `${instData.name} - Levey-Jennings QC`;
            const archiveNav = buildQcMonthNav(instData, monthKey);
            const cards = renderQcMonthCards(instData, monthKey, analyteKey);
            qcModalContent.innerHTML = `${archiveNav}<div class="qc-chart-container">${cards}</div>`;
        }

        function handleQcButtonClick(instId) {
            const inst = ownedInstruments.find(item => item.id === instId);
            if (!inst) return;
            if (!inst.qcEnrolled) {
                document.getElementById('qc-status-instrument').textContent = inst.name;
                document.getElementById('qc-enrollment-card').innerHTML = `<span class="pt-enrollment-state not-enrolled">QC Not Performing</span><p>Purchase QC for ${inst.name} from the Purchase Catalogue to start quality-control monitoring.</p><button class="compliance-action" onclick="closeQcStatusModal(); openQcServiceCatalogue()">Open Purchase Catalogue</button>`;
                document.getElementById('qc-status-modal').style.display = 'flex';
                return;
            }
            openQcModal(instId);
        }
        function closeQcStatusModal() { document.getElementById('qc-status-modal').style.display = 'none'; }
        function openQcServiceCatalogue() {
            closeQcStatusModal();
            closeRoster();
            openShop();
            openShopSegment('compliance');
        }
        const QC_FAILURE_SCENARIOS = [
            {
                rule: '1_3s',
                ruleLabel: '1₃ₛ Violation',
                errorType: 'random',
                title: 'Extreme Outlier (> 3 SD)',
                description: 'Today’s control run spiked more than 3 standard deviations above the mean — classic random error (e.g., micro-bubble in sample probe or transient aspiration glitch).',
                hint: 'Random outliers often resolve on a repeat QC run, or via probe maintenance / fresh control vial.',
                offsets: [-0.3, 0.4, -0.5, 0.2, 0.6, -0.4, 0.1, -0.2, 0.5, -0.1, 0.3, 3.4],
                violatingIndices: [11]
            },
            {
                rule: '2_2s',
                ruleLabel: '2₂ₛ Violation',
                errorType: 'systematic',
                title: 'Consecutive > 2 SD Shift',
                description: 'Two consecutive control values exceeded +2 SD on the same side of the mean — classic systematic shift (calibration bias or reagent lot shift).',
                hint: 'Systematic shifts rarely self-correct by simply re-running QC; recalibrating or replacing the reagent/control lot addresses the root cause.',
                offsets: [0.2, -0.3, 0.4, 0.1, -0.2, 0.3, 0.5, 0.8, 1.1, 1.4, 2.3, 2.5],
                violatingIndices: [10, 11]
            },
            {
                rule: 'R_4s',
                ruleLabel: 'R₄ₛ Violation',
                errorType: 'mechanical',
                title: 'Excessive Dispersion (> 4 SD Swing)',
                description: 'Consecutive control measurements swung from -2.2 SD to +2.3 SD (4.5 SD range) — classic random precision failure caused by dirty aperture, worn tubing, or fluidics instability.',
                hint: 'Precision/mechanical scatter requires unscheduled instrument maintenance (or field service) rather than calibration alone.',
                offsets: [0.1, -0.4, 0.5, -0.3, 0.2, 0.6, -0.7, 0.8, -1.1, 1.3, -2.2, 2.3],
                violatingIndices: [10, 11]
            },
            {
                rule: '4_1s',
                ruleLabel: '4₁ₛ Violation',
                errorType: 'systematic',
                title: 'Four Consecutive Runs > +1 SD',
                description: 'Four consecutive control points landed above +1 SD — emerging systematic bias (reagent degradation, evaporating open control vial, or drifting calibration).',
                hint: 'Recalibrating or loading a fresh reagent & control lot restores accuracy; re-running the same setup will likely repeat.',
                offsets: [-0.2, 0.3, -0.1, 0.4, -0.3, 0.2, 0.6, 0.9, 1.3, 1.5, 1.7, 1.9],
                violatingIndices: [8, 9, 10, 11]
            },
            {
                rule: '10x',
                ruleLabel: '10ₓ Trend / Drift',
                errorType: 'systematic',
                title: 'Calibration Drift (10 Points Above Mean)',
                description: 'Ten consecutive control values plotted on the same side of the mean with an upward drift — classic calibration drift.',
                hint: 'Recalibrate the analyzer to re-center the curve; re-running QC without intervention will continue drifting.',
                offsets: [-0.4, -0.2, 0.3, 0.4, 0.6, 0.7, 0.9, 1.0, 1.2, 1.4, 1.7, 2.1],
                violatingIndices: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
            }
        ];

        function buildQcTroubleshootChartSvg(issue) {
            const width = 760;
            const height = 280;
            const margin = { top: 22, right: 64, bottom: 34, left: 60 };
            const plotW = width - margin.left - margin.right;
            const plotH = height - margin.top - margin.bottom;
            const minVal = issue.target - (3.8 * issue.sd);
            const maxVal = issue.target + (3.8 * issue.sd);
            const yFor = val => margin.top + plotH - (((val - minVal) / (maxVal - minVal || 1)) * plotH);
            const xFor = idx => margin.left + (idx / Math.max(issue.points.length - 1, 1)) * plotW;

            const upper2Y = yFor(issue.target + 2 * issue.sd);
            const upper3Y = yFor(issue.target + 3 * issue.sd);
            const lower2Y = yFor(issue.target - 2 * issue.sd);
            const lower3Y = yFor(issue.target - 3 * issue.sd);

            const sdLines = [-3, -2, -1, 0, 1, 2, 3].map(offset => {
                const v = issue.target + offset * issue.sd;
                const y = yFor(v);
                const stroke = offset === 0 ? '#f8fafc' : Math.abs(offset) === 3 ? '#f87171' : Math.abs(offset) === 2 ? '#fbbf24' : 'rgba(148,163,184,0.35)';
                return `
                    <line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="${stroke}" stroke-dasharray="${offset === 0 ? '' : '5 5'}" stroke-width="${offset === 0 ? 1.5 : 1}" />
                    <text x="${width - margin.right + 6}" y="${y + 3}" fill="${stroke}" font-size="10" font-weight="${offset === 0 ? '700' : '400'}">${offset === 0 ? 'Mean' : `${offset > 0 ? '+' : ''}${offset}SD`}</text>
                    <text x="${margin.left - 8}" y="${y + 3}" fill="#94a3b8" font-size="9" text-anchor="end">${v.toFixed(issue.digits)}</text>
                `;
            }).join('');

            const pathD = issue.points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(pt.value).toFixed(1)}`).join(' ');
            const violatingSet = new Set(issue.violatingIndices || []);
            const firstViolIdx = Math.min(...(issue.violatingIndices || [issue.points.length - 1]));
            const lastViolIdx = Math.max(...(issue.violatingIndices || [issue.points.length - 1]));
            const zoneX = Math.max(margin.left, xFor(firstViolIdx) - 16);
            const zoneW = Math.min(width - margin.right - zoneX, (xFor(lastViolIdx) - zoneX) + 18);

            const dots = issue.points.map((pt, idx) => {
                const cx = xFor(idx);
                const cy = yFor(pt.value);
                const bad = violatingSet.has(idx);
                return `
                    ${bad ? `<circle cx="${cx}" cy="${cy}" r="10" fill="rgba(248,113,113,0.25)" stroke="#f87171" stroke-width="1.5"/>` : ''}
                    <circle cx="${cx}" cy="${cy}" r="${bad ? 5.5 : 4.2}" fill="${bad ? '#ef4444' : '#4ade80'}" stroke="#f8fafc" stroke-width="1.3" />
                    <text x="${cx}" y="${height - 10}" fill="${bad ? '#fca5a5' : '#94a3b8'}" font-size="9" font-weight="${bad ? '700' : '400'}" text-anchor="middle">${pt.label}</text>
                `;
            }).join('');

            return `
                <svg viewBox="0 0 ${width} ${height}" class="qc-troubleshoot-svg" xmlns="http://www.w3.org/2000/svg">
                    <rect x="0" y="0" width="${width}" height="${height}" rx="8" fill="#0b1220"/>
                    <rect x="${margin.left}" y="${margin.top}" width="${plotW}" height="${Math.max(0, upper2Y - margin.top)}" fill="rgba(248,113,113,0.1)"/>
                    <rect x="${margin.left}" y="${lower2Y}" width="${plotW}" height="${Math.max(0, (margin.top + plotH) - lower2Y)}" fill="rgba(248,113,113,0.1)"/>
                    <rect x="${zoneX}" y="${margin.top}" width="${Math.max(26, zoneW)}" height="${plotH}" rx="4" fill="rgba(248,113,113,0.12)" stroke="rgba(248,113,113,0.55)" stroke-dasharray="4 3"/>
                    <text x="${zoneX + Math.max(26, zoneW) / 2}" y="${margin.top + 13}" fill="#fca5a5" font-size="9.5" font-weight="800" text-anchor="middle">PROBLEM AREA (${issue.ruleLabel})</text>
                    ${sdLines}
                    <path d="${pathD}" fill="none" stroke="#38bdf8" stroke-width="2" />
                    ${dots}
                </svg>
            `;
        }

        function renderQcTroubleshootView(instData, feedback = null) {
            const issue = instData.activeQcIssue;
            if (!issue) {
                openQcArchiveModal(instData.id);
                return;
            }
            qcModalTitle.textContent = `${instData.name} — QC Failure Troubleshooting`;
            const feedbackBanner = feedback
                ? `<div class="qc-troubleshoot-feedback ${feedback.resolved ? 'resolved' : 'pending'}"><strong>${feedback.heading}</strong><p>${feedback.message}</p></div>`
                : '';

            qcModalContent.innerHTML = `
                <div class="qc-troubleshoot-banner">
                    <div>
                        <span class="cap-form-kicker" style="color:#fca5a5;">Out-of-Control QC · Detected Day ${issue.day}</span>
                        <h3>${issue.analyteLabel} — ${issue.ruleLabel}: ${issue.title}</h3>
                        <p class="devtools-note">${issue.description}</p>
                        <p class="qc-troubleshoot-hint"><strong>Clinical clue:</strong> ${issue.hint}</p>
                    </div>
                    <button type="button" class="quiz-back-btn" onclick="openQcArchiveModal('${instData.id}')">Full Monthly Archive</button>
                </div>
                ${feedbackBanner}
                <div class="qc-troubleshoot-graph-wrap">
                    ${buildQcTroubleshootChartSvg(issue)}
                </div>
                ${!issue.resolved ? `
                    <div class="qc-troubleshoot-options">
                        <h3>Director Decision — Choose Corrective Action</h3>
                        <div class="qc-decision-grid">
                            <button type="button" class="qc-decision-card" onclick="applyQcTroubleshootingAction('${instData.id}', 'rerun')">
                                <span class="qc-decision-cost">$0 · Check Next Day</span>
                                <strong>Re-run QC &amp; Monitor Tomorrow</strong>
                                <small>Best for isolated random outliers (e.g., air bubble). If the error is systematic or mechanical, QC will fail again tomorrow.</small>
                            </button>
                            <button type="button" class="qc-decision-card" onclick="applyQcTroubleshootingAction('${instData.id}', 'calibrate')">
                                <span class="qc-decision-cost">$350 · Calibrator Pack</span>
                                <strong>Recalibrate Analyzer</strong>
                                <small>Corrects calibration drift and systematic bias (2₂ₛ, 4₁ₛ, 10ₓ) and runs immediate post-calibration QC.</small>
                            </button>
                            <button type="button" class="qc-decision-card" onclick="applyQcTroubleshootingAction('${instData.id}', 'maintenance')">
                                <span class="qc-decision-cost">$500 · Maintenance Kit</span>
                                <strong>Perform Machine Maintenance</strong>
                                <small>Cleans probes, aperture, and fluidics; logs unscheduled maintenance and resolves precision/mechanical errors (R₄ₛ, 1₃ₛ).</small>
                            </button>
                            <button type="button" class="qc-decision-card" onclick="applyQcTroubleshootingAction('${instData.id}', 'reagent')">
                                <span class="qc-decision-cost">$450 · Fresh Reagents &amp; Controls</span>
                                <strong>Replace Reagent &amp; Control Lot</strong>
                                <small>Eliminates degraded reagents or evaporated control vials causing shifts (2₂ₛ, 4₁ₛ, 1₃ₛ).</small>
                            </button>
                            <button type="button" class="qc-decision-card qc-decision-service" onclick="applyQcTroubleshootingAction('${instData.id}', 'service')">
                                <span class="qc-decision-cost">$1,200 · Field Service</span>
                                <strong>Hold Testing &amp; Call Field Service</strong>
                                <small>Takes analyzer offline for comprehensive vendor engineer repair — guaranteed resolution for any persistent QC failure.</small>
                            </button>
                        </div>
                    </div>
                ` : `
                    <div class="cap-form-actions">
                        <button type="button" class="compliance-action" onclick="document.getElementById('qc-modal').style.display='none'">Return to Lab</button>
                    </div>
                `}
            `;
            qcModal.style.display = 'flex';
        }

        function resolveActiveQcIssue(instData, note) {
            const issue = instData.activeQcIssue;
            if (!issue) return;
            issue.resolved = true;
            issue.rerunPending = false;
            issue.resolutionNote = note;
            instData.qc = 'Pass';
            // Append an in-control verification QC point to the graph & history
            const recoveredVal = Number((issue.target + ((Math.random() - 0.5) * issue.sd * 0.6)).toFixed(issue.digits));
            issue.points.push({ label: 'Post-Fix', value: recoveredVal });
            ensureQcHistory(instData);
            const qcDate = getQcDateFromDay(currentDay);
            instData.qcHistory[issue.analyteKey]?.push({
                day: qcDate.dayOfMonth,
                date: new Date(qcDate.year, qcDate.monthIndex, qcDate.dayOfMonth).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                monthKey: qcDate.monthKey,
                value: recoveredVal
            });
            // Clear active issue object after showing resolved screen (keep resolved state until modal closes)
            setTimeout(() => {
                if (instData.activeQcIssue?.resolved) instData.activeQcIssue = null;
                renderOwnedInstrumentSprites();
                if (rosterModal.style.display === 'flex') populateRoster();
                updateUI();
            }, 0);
        }

        function applyQcTroubleshootingAction(instId, action) {
            const instData = ownedInstruments.find(i => i.id === instId);
            const issue = instData?.activeQcIssue;
            if (!instData || !issue || issue.resolved) return;

            if (action === 'rerun') {
                issue.rerunPending = true;
                recordTurnEvent({
                    category: 'event',
                    severity: 'info',
                    title: `QC Re-run Scheduled: ${instData.name}`,
                    detail: `Director elected to re-run ${issue.analyteLabel} QC and evaluate tomorrow's control run.`
                });
                renderQcTroubleshootView(instData, {
                    resolved: false,
                    heading: 'Re-run Scheduled for Next Day',
                    message: issue.errorType === 'random'
                        ? `You chose to repeat QC and monitor tomorrow. Because ${issue.ruleLabel} is often a random error, tomorrow's run has a strong chance of clearing cleanly.`
                        : `You chose to repeat QC and monitor tomorrow. Note: ${issue.ruleLabel} typically reflects a ${issue.errorType} issue — if it does not clear tomorrow, you will be alerted again to intervene.`
                });
                updateUI();
                return;
            }

            const costs = { calibrate: 350, maintenance: 500, reagent: 450, service: 1200 };
            const cost = costs[action] || 0;
            if (currentBudget < cost) {
                alert(`Insufficient funds ($${cost.toLocaleString()} required).`);
                return;
            }
            currentBudget -= cost;

            if (action === 'calibrate') {
                if (issue.errorType === 'systematic') {
                    resolveActiveQcIssue(instData, 'Recalibrated analyzer');
                    recordTurnEvent({ category: 'event', severity: 'info', title: `QC Resolved by Recalibration: ${instData.name}`, detail: `Recalibration ($350) corrected the ${issue.ruleLabel} on ${issue.analyteLabel}. Post-calibration QC passed within ±1 SD.` });
                    renderQcTroubleshootView(instData, {
                        resolved: true,
                        heading: 'QC Resolved — Calibration Restored Accuracy!',
                        message: `Recalibrating the analyzer ($350) corrected the ${issue.ruleLabel} systematic bias on ${issue.analyteLabel}. Post-calibration QC returned safely within ±1 SD.`
                    });
                } else {
                    renderQcTroubleshootView(instData, {
                        resolved: false,
                        heading: 'Calibration Alone Did Not Clear the Error',
                        message: `Post-calibration QC on ${issue.analyteLabel} is still unstable because ${issue.ruleLabel} reflects a ${issue.errorType} issue rather than calibration drift. Try performing machine maintenance or replacing reagents/controls.`
                    });
                }
                updateUI();
                return;
            }

            if (action === 'maintenance') {
                instData.maintenanceLog ||= [];
                instData.maintenanceLog.push({ day: currentDay, label: `Unscheduled QC maintenance (${issue.ruleLabel})` });
                instData.lastMaintenanceDay = currentDay;
                if (issue.errorType === 'mechanical' || issue.errorType === 'random') {
                    resolveActiveQcIssue(instData, 'Performed unscheduled maintenance');
                    recordTurnEvent({ category: 'event', severity: 'info', title: `QC Resolved by Maintenance: ${instData.name}`, detail: `Unscheduled maintenance ($500) cleared the ${issue.ruleLabel} on ${issue.analyteLabel} and was logged in Maintenance History.` });
                    renderQcTroubleshootView(instData, {
                        resolved: true,
                        heading: 'QC Resolved — Maintenance Cleared Fluidics & Aperture!',
                        message: `Cleaning the sample probe and aperture ($500) eliminated the ${issue.ruleLabel} on ${issue.analyteLabel} and was logged in Maintenance History. Follow-up QC passed within ±1 SD.`
                    });
                } else {
                    renderQcTroubleshootView(instData, {
                        resolved: false,
                        heading: 'Maintenance Logged, But Bias Persists',
                        message: `Maintenance ($500) was documented, but ${issue.ruleLabel} is a systematic shift/drift. Recalibrate the analyzer or replace the reagent & control lot to re-center ${issue.analyteLabel}.`
                    });
                }
                updateUI();
                return;
            }

            if (action === 'reagent') {
                if (issue.errorType === 'systematic' || issue.errorType === 'random') {
                    resolveActiveQcIssue(instData, 'Replaced reagent & control lot');
                    recordTurnEvent({ category: 'event', severity: 'info', title: `QC Resolved with Fresh Reagents: ${instData.name}`, detail: `Loading a new reagent & control lot ($450) resolved ${issue.ruleLabel} on ${issue.analyteLabel}.` });
                    renderQcTroubleshootView(instData, {
                        resolved: true,
                        heading: 'QC Resolved — Fresh Reagent & Control Lot Passed!',
                        message: `Loading fresh reagents and freshly reconstituted controls ($450) resolved the ${issue.ruleLabel} on ${issue.analyteLabel}. Repeat QC is back in control.`
                    });
                } else {
                    renderQcTroubleshootView(instData, {
                        resolved: false,
                        heading: 'Fresh Lot Still Showing Precision Scatter',
                        message: `Even with fresh reagents ($450), ${issue.analyteLabel} still shows ${issue.ruleLabel} dispersion. Perform machine maintenance to clean the aperture/fluidics.`
                    });
                }
                updateUI();
                return;
            }

            if (action === 'service') {
                instData.maintenanceLog ||= [];
                instData.maintenanceLog.push({ day: currentDay, label: `Field service repair (${issue.ruleLabel})` });
                instData.status = 'Offline';
                resolveActiveQcIssue(instData, 'Field service repair completed');
                recordTurnEvent({ category: 'event', severity: 'info', title: `Field Service Completed: ${instData.name}`, detail: `Vendor engineer resolved ${issue.ruleLabel} ($1,200). Switch ${instData.name} back Online from its workstation page when ready.` });
                renderQcTroubleshootView(instData, {
                    resolved: true,
                    heading: 'Field Service Resolved QC Failure',
                    message: `Vendor field service ($1,200) rebuilt the fluidics, recalibrated ${instData.name}, and confirmed passing QC. The analyzer is currently Offline — toggle it back Online from its workstation card when ready.`
                });
                updateUI();
            }
        }

        function openQcArchiveModal(instId) {
            const instData = ownedInstruments.find(i => i.id === instId);
            if (!instData) return;
            ensureQcHistory(instData);
            const monthKeys = getQcMonthKeys(instData);
            const defaultMonth = monthKeys.includes(getCurrentQcMonthKey()) ? getCurrentQcMonthKey() : (monthKeys.length ? monthKeys[monthKeys.length - 1] : getCurrentQcMonthKey());
            const defaultKey = getInstrumentAnalytes(instData)[0].key;
            qcModalTitle.textContent = `${instData.name} - Levey-Jennings QC`;
            qcModalContent.innerHTML = `${buildQcMonthNav(instData, defaultMonth)}<div class="qc-chart-container">${renderQcMonthCards(instData, defaultMonth, defaultKey)}</div>`;
            qcModal.style.display = 'flex';
        }

        function openQcModal(instId) {
            const instData = ownedInstruments.find(i => i.id === instId);
            if (!instData) return;
            if (!instData.qcEnrolled) {
                handleQcButtonClick(instId);
                return;
            }
            if (!isInstrumentVerified(instData)) {
                alert(`${instData.name} must be marked as verified before QC can run.`);
                return;
            }
            if (instData.activeQcIssue && !instData.activeQcIssue.resolved) {
                renderQcTroubleshootView(instData);
                return;
            }
            openQcArchiveModal(instId);
        }
        function isInstrumentVerified(inst) {
            if (!inst) return false;
            return inst.verification === 'Verified' || inst.verification === 'Complete' || inst.status === 'Online';
        }
        function getBadgeClass(statusStr) { if (['pass', 'online', 'verified', 'complete'].includes(statusStr.toLowerCase())) return 'badge-pass'; if (['fail', 'not verified'].includes(statusStr.toLowerCase())) return 'badge-fail'; return 'badge-offline'; }
        function getPtButtonState(inst) {
            if (!inst.ptEnrolled) return { label: 'Not Enrolled', className: 'badge-fail', actionClass: 'clickable', showWarning: false };
            return { label: 'Enrolled', className: 'badge-pass', actionClass: 'green-action', showWarning: false };
        }
        function populateRoster() {
            const deptTabsEl = document.getElementById('roster-dept-tabs');
            const deptHeaderEl = document.getElementById('roster-dept-header');
            const complexityTabsEl = document.getElementById('roster-complexity-tabs');
            const folderPaneEl = document.getElementById('roster-folder-pane');
            const summaryEl = document.getElementById('roster-summary');

            const activeDept = CORE_LAB_DEPARTMENTS.find(d => d.id === activeRosterDepartment) || CORE_LAB_DEPARTMENTS[0];
            activeRosterDepartment = activeDept.id;
            const activeTierId = getActiveRosterDeptComplexity(activeDept.id);
            const activeTier = COMPLEXITY_TIERS.find(t => t.id === activeTierId) || COMPLEXITY_TIERS[0];

            if (summaryEl) {
                summaryEl.textContent = ownedInstruments.length
                    ? `${ownedInstruments.length} instrument${ownedInstruments.length === 1 ? '' : 's'} installed across Core Lab departments · Select a department folder and complexity sub-folder.`
                    : 'No instruments installed yet · Organized by Core Lab department and CLIA complexity.';
            }

            if (deptTabsEl) {
                deptTabsEl.innerHTML = CORE_LAB_DEPARTMENTS.map(dept => {
                    const deptInsts = ownedInstruments.filter(inst => getInstrumentDepartmentId(inst) === dept.id);
                    const isActive = dept.id === activeDept.id;
                    const hasAlert = deptInsts.some(inst => Boolean(inst.activeQcIssue && !inst.activeQcIssue.resolved));
                    return `<button type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}" class="roster-dept-tab${isActive ? ' active' : ''}" onclick="selectRosterDepartment('${dept.id}')"><span aria-hidden="true">${dept.icon}</span><span>${dept.label}</span><span class="shop-dept-count">${deptInsts.length}</span>${hasAlert ? '<span class="roster-tab-alert-dot" title="Active QC alert" aria-label="Active QC alert"></span>' : ''}</button>`;
                }).join('');
            }

            const deptInsts = ownedInstruments.filter(inst => getInstrumentDepartmentId(inst) === activeDept.id);

            if (deptHeaderEl) {
                deptHeaderEl.innerHTML = `
                    <div class="shop-dept-title-wrap">
                        <span aria-hidden="true">${activeDept.icon}</span>
                        <div>
                            <h3>${activeDept.label}</h3>
                            <span class="shop-dept-sub">${activeDept.desc}</span>
                        </div>
                    </div>
                    <span class="shop-dept-count">${deptInsts.length} instrument${deptInsts.length === 1 ? '' : 's'}</span>`;
            }

            if (complexityTabsEl) {
                complexityTabsEl.innerHTML = COMPLEXITY_TIERS.map(tier => {
                    const tierInsts = deptInsts.filter(inst => getInstrumentComplexityMeta(inst).id === tier.id);
                    const isActive = tier.id === activeTier.id;
                    const hasAlert = tierInsts.some(inst => Boolean(inst.activeQcIssue && !inst.activeQcIssue.resolved));
                    return `<button type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}" class="shop-folder-tab ${tier.className}${isActive ? ' active' : ''}" onclick="selectRosterDeptComplexity('${activeDept.id}', '${tier.id}')"><span class="complexity-dot ${tier.dotClass}"></span><span>${tier.label}</span><span class="shop-folder-count">${tierInsts.length}</span>${hasAlert ? '<span class="roster-tab-alert-dot" title="Active QC alert" aria-label="Active QC alert"></span>' : ''}</button>`;
                }).join('');
            }

            if (folderPaneEl) {
                folderPaneEl.className = `shop-folder-pane roster-folder-pane ${activeTier.className}`;
            }

            const visibleInstruments = deptInsts.filter(inst => getInstrumentComplexityMeta(inst).id === activeTier.id);
            rosterBody.innerHTML = '';
            if (visibleInstruments.length === 0) {
                const emptyText = ownedInstruments.length === 0
                    ? 'No instruments currently in lab.'
                    : deptInsts.length === 0
                        ? `No ${activeDept.label} instruments installed in the lab yet.`
                        : `No ${activeTier.label} instruments installed in ${activeDept.label} yet.`;
                rosterBody.innerHTML = `<tr><td colspan="7" class="roster-empty-cell">${emptyText}</td></tr>`;
                return;
            }
            visibleInstruments.forEach(inst => {
                const tr = document.createElement('tr');
                const waived = isWaivedInstrument(inst);
                const compMeta = getInstrumentComplexityMeta(inst);
                const compPill = `<span class="complexity-pill ${compMeta.className}">${compMeta.label}</span>`;
                const rentalBadge = inst.acquisitionType === 'reagent_rental' ? ' <span class="rental-pill">Rental</span>' : '';
                if (waived) {
                    tr.innerHTML = `<td><span class="instrument-name-label instrument-name-with-tier"><span class="complexity-dot ${compMeta.dotClass}"></span>${inst.name}${compPill}</span></td><td><span class="status-badge ${getBadgeClass(inst.status)}">${inst.status}</span></td><td><span class="status-badge badge-pass">Waived (IFU)</span></td><td><span class="status-badge badge-offline">Not Required</span></td><td><span class="status-badge badge-pass">CLIA-Waived</span></td><td><button class="${inst.sopSigned ? 'sop-status-badge sop-signed' : 'sop-row-button'}" onclick="openSopModal('${inst.id}')">${inst.sopSigned ? 'Signed' : 'Optional SOP'}</button></td><td><span class="status-badge badge-offline">Not Required</span></td>`;
                    rosterBody.appendChild(tr);
                    return;
                }
                const verificationIsActive = inst.verification === 'Verified';
                const verificationClass = verificationIsActive ? 'clickable green-action badge-pass' : `clickable ${getBadgeClass(inst.verification)}`;
                let verifHTML = `<button class="status-badge ${verificationClass}" onclick="openVerificationScreen('${inst.id}')">${inst.verification}</button>`;
                if (inst.verification === 'Not Verified') {
                    verifHTML = `<button class="status-badge clickable ${getBadgeClass(inst.verification)}" onclick="openVerificationScreen('${inst.id}')">${inst.verification}</button>`;
                }
                const hasQcFailure = Boolean(inst.activeQcIssue && !inst.activeQcIssue.resolved);
                const qcCell = `<button class="status-badge clickable ${hasQcFailure ? 'badge-fail' : inst.qcEnrolled ? 'green-action badge-pass' : 'badge-fail'}" onclick="handleQcButtonClick('${inst.id}')">${hasQcFailure ? `QC Failed (${inst.activeQcIssue.ruleLabel})` : inst.qcEnrolled ? 'Performing' : 'Not Performing'}</button>`;
                const ptState = getPtButtonState(inst);
                const ptWarning = ptState.showWarning ? '<span class="pt-warning-mark">⚠</span>' : '';
                const ptCell = `<button class="status-badge clickable ${ptState.actionClass} ${ptState.className}" onclick="handlePtButtonClick('${inst.id}')">${ptState.label}${ptWarning}</button>`;
                const sopLabel = inst.sopSigned ? 'Signed' : 'Review SOP';
                const sopClass = inst.sopSigned ? 'sop-status-badge sop-signed' : 'sop-row-button';
                const sopCell = `<button class="${sopClass}" onclick="openSopModal('${inst.id}')">${sopLabel}</button>`;
                const lisState = inst.lisMapping || { signed: false, errors: [] };
                const lisLabel = lisState.signed ? 'Signed' : lisState.errors?.length ? 'Needs IT' : 'Test Mapping';
                const lisCell = `<button class="${lisState.signed ? 'sop-status-badge sop-signed' : 'lis-row-button'}" onclick="openLisModal('${inst.id}')">${lisLabel}</button>`;
                tr.innerHTML = `<td><span class="instrument-name-label instrument-name-with-tier"><span class="complexity-dot ${compMeta.dotClass}"></span>${inst.name}${compPill}${rentalBadge}</span></td><td><span class="status-badge ${getBadgeClass(inst.status)}">${inst.status}</span></td><td>${qcCell}</td><td>${ptCell}</td><td>${verifHTML}</td><td>${sopCell}</td><td>${lisCell}</td>`;
                rosterBody.appendChild(tr);
            });
        }
        function openVerificationScreen(instId) {
            verifyingInstrumentId = instId; const instData = ownedInstruments.find(i => i.id === instId); const catalogData = getCatalogItem(instData.catalogId);
            verifName.textContent = instData.name; verifSprite.style.backgroundColor = catalogData.color; verifSprite.replaceChildren();
            if (catalogData.icon) { verifSprite.innerHTML = catalogData.icon; } else { verifSprite.textContent = catalogData.abv; }
            verifSprite.style.width = (catalogData.w * 2) + 'px'; verifSprite.style.height = (catalogData.h * 2) + 'px';
            renderStudyButtons(instData); closeRoster(); verificationView.style.display = 'flex';
        }
        function openIFU() {
            if (!verifyingInstrumentId) return; const instData = ownedInstruments.find(i => i.id === verifyingInstrumentId); const catalogData = getCatalogItem(instData.catalogId);
            document.getElementById('ifu-content').innerHTML = catalogData.ifu || '<p>No IFU available for this instrument.</p>'; document.getElementById('ifu-modal').style.display = 'flex';
        }
        function renderStudyButtons(instData) {
            studyButtonsContainer.innerHTML = ''; const studiesList = requiredVerificationStudies;
            studiesList.forEach(key => {
                const status = instData.studies[key]; const def = studyDefs[key];
                let statusClass = 'status-not-started'; if (status === 'Pass') statusClass = 'status-pass'; if (status === 'Fail') statusClass = 'status-fail';
                const btn = document.createElement('button'); btn.className = 'study-btn'; btn.onclick = () => launchStudyRunner(key);
                btn.innerHTML = `<span>${def.title}</span><span class="study-status ${statusClass}">${status}</span>`; studyButtonsContainer.appendChild(btn);
            });
        }
        function closeVerificationScreen() { verificationView.style.display = 'none'; verifyingInstrumentId = null; }

        function isEsrVerificationInstrument(instData) {
            const cat = getCatalogItem(instData?.catalogId);
            return cat?.testLabel === 'ESR';
        }
        function setResultsTableForStudy(studyKey, isEsr = false) {
            const headerRow = document.querySelector('.results-table thead tr');
            if (!headerRow) return;
            if (isEsr) {
                if (studyKey === 'Accuracy') {
                    headerRow.innerHTML = '<th>Sample #</th><th>Westergren Ref (mm/hr)</th><th>Automated ESR (mm/hr)</th>';
                } else if (studyKey === 'Precision') {
                    headerRow.innerHTML = '<th>Sample #</th><th>ESR Normal Ctrl (mm/hr)</th><th>ESR Abnormal Ctrl (mm/hr)</th>';
                } else {
                    headerRow.innerHTML = '<th>Sample #</th><th>ESR (mm/hr)</th>';
                }
                return;
            }
            if (studyKey === 'Accuracy') {
                headerRow.innerHTML = '<th>Sample #</th><th>WBC Ref</th><th>WBC</th><th>RBC Ref</th><th>RBC</th><th>HGB Ref</th><th>HGB</th><th>PLT Ref</th><th>PLT</th>';
            } else {
                headerRow.innerHTML = '<th>Sample #</th><th>WBC (10³/µL)</th><th>RBC (10⁶/µL)</th><th>HGB (g/dL)</th><th>PLT (10³/µL)</th>';
            }
        }

        function buildAccuracyGraphSet(extraData, data, isEsr = false) {
            const params = isEsr
                ? [{ key: 'esr', label: 'ESR', ref: extraData.refEsr, xLabel: 'Reference Westergren ESR (mm/hr)', yLabel: 'Observed Automated ESR (mm/hr)' }]
                : [
                    { key: 'wbc', label: 'WBC', ref: extraData.refWbc, xLabel: 'Reference Method WBC', yLabel: 'Observed Test WBC' },
                    { key: 'rbc', label: 'RBC', ref: extraData.refRbc, xLabel: 'Reference Method RBC', yLabel: 'Observed Test RBC' },
                    { key: 'hgb', label: 'HGB', ref: extraData.refHgb, xLabel: 'Reference Method HGB', yLabel: 'Observed Test HGB' },
                    { key: 'plt', label: 'PLT', ref: extraData.refPlt, xLabel: 'Reference Method PLT', yLabel: 'Observed Test PLT' }
                ];

            const row = document.createElement('div'); row.className = 'graph-choice-row';
            params.forEach(({ key, label, ref, xLabel, yLabel }) => {
                const btn = document.createElement('button');
                btn.className = 'graph-choice-btn';
                btn.textContent = `${label} Graph`;
                btn.onclick = () => openAccuracyGraphPopup(key, extraData, data, xLabel, yLabel);
                row.appendChild(btn);
            });
            runnerGraphContainer.innerHTML = '';
            runnerGraphContainer.appendChild(row);
            runnerGraphContainer.style.marginTop = '0';
            runnerGraphContainer.style.paddingTop = '0';
        }

        function openAccuracyGraphPopup(key, extraData, data, xLabel, yLabel) {
            const keyMap = {
                esr: { ref: extraData.refEsr, y: data.esr, title: 'ESR (mm/hr)' },
                wbc: { ref: extraData.refWbc, y: data.wbc, title: 'WBC' },
                rbc: { ref: extraData.refRbc, y: data.rbc, title: 'RBC' },
                hgb: { ref: extraData.refHgb, y: data.hgb, title: 'HGB' },
                plt: { ref: extraData.refPlt, y: data.plt, title: 'PLT' }
            };
            const metric = keyMap[key];
            document.getElementById('graph-modal-title').textContent = `${metric.title} Accuracy Graph`;
            document.getElementById('graph-modal-content').innerHTML = buildSVGPlot(metric.ref, metric.y, xLabel, yLabel);
            document.getElementById('graph-modal').style.display = 'flex';
        }

        /** --- MATH HELPERS --- */
        const calcMean = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
        const calcSD = (arr, mean) => Math.sqrt(arr.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (arr.length - 1));
        const calcCV = (sd, mean) => (sd / mean) * 100;
        const calcRI = (arr) => { const m = calcMean(arr); const s = calcSD(arr, m); return `${Math.max(0, (m - 2*s)).toFixed(1)} - ${(m + 2*s).toFixed(1)}`; };
        const referenceStudyZScores = [-1.5, -1.25, -1.1, -0.95, -0.8, -0.65, -0.5, -0.35, -0.2, -0.05, 0.05, 0.2, 0.35, 0.5, 0.65, 0.8, 0.95, 1.1, 1.25, 1.5];
        function generateReferenceStudySamples([lower, upper]) {
            const targetMean = (lower + upper) / 2;
            const targetSd = (upper - lower) / 4;
            const zScoreSd = calcSD(referenceStudyZScores, 0);
            return referenceStudyZScores.map(zScore => targetMean + (zScore * targetSd / zScoreSd));
        }
        const pearsonR = (x, y) => {
            const xM = calcMean(x), yM = calcMean(y);
            let num = 0, den1 = 0, den2 = 0;
            for(let i=0; i<x.length; i++) {
                num += (x[i] - xM) * (y[i] - yM);
                den1 += Math.pow(x[i] - xM, 2); den2 += Math.pow(y[i] - yM, 2);
            }
            return num / Math.sqrt(den1 * den2);
        };
        const buildSVGPlot = (xData, yData, xTitle, yTitle) => {
            const xMin = Math.min(...xData); const xMax = Math.max(...xData); const yMin = Math.min(...yData); const yMax = Math.max(...yData);
            const commonMin = Math.min(xMin, yMin); const commonMax = Math.max(xMax, yMax);
            const pad = (commonMax - commonMin || 1) * 0.15;
            const plotMin = commonMin - pad; const plotMax = commonMax + pad; const plotRange = plotMax - plotMin || 1;
            const plotSize = 180;
            const margin = 54;
            const labelSpace = 20;
            const legendStartY = 18;

            let points = '';
            let ticks = '';
            const tickCount = 5;
            for (let i = 0; i <= tickCount; i++) {
                const ratio = i / tickCount;
                const value = plotMin + (plotRange * ratio);
                const xPx = margin + (ratio * plotSize);
                const yPx = margin + plotSize - (ratio * plotSize);
                ticks += `<line x1="${xPx}" y1="${margin}" x2="${xPx}" y2="${margin + plotSize}" stroke="rgba(255,255,255,0.12)" stroke-width="1" />`;
                ticks += `<line x1="${margin}" y1="${yPx}" x2="${margin + plotSize}" y2="${yPx}" stroke="rgba(255,255,255,0.12)" stroke-width="1" />`;
                ticks += `<text x="${xPx}" y="${margin + plotSize + labelSpace}" fill="#f8fafc" font-size="9" text-anchor="middle">${value.toFixed(1)}</text>`;
                ticks += `<text x="${margin - 10}" y="${yPx + 3}" fill="#f8fafc" font-size="9" text-anchor="end">${value.toFixed(1)}</text>`;
            }

            for(let i=0; i<xData.length; i++) {
                const nx = margin + ((xData[i] - plotMin) / plotRange) * plotSize;
                const ny = margin + plotSize - ((yData[i] - plotMin) / plotRange) * plotSize;
                points += `<circle cx="${nx.toFixed(2)}" cy="${ny.toFixed(2)}" r="2.2" fill="#f8fafc" stroke="#38bdf8" stroke-width="0.9" />`;
            }
            return `
                <div style="font-size: 0.9rem; font-weight: bold; color: #f8fafc; margin-bottom: 4px;">${xTitle} vs ${yTitle}</div>
                <svg viewBox="0 0 300 290" width="100%" height="100%" style="max-width: 100%; max-height: 100%; background: #111827; border: 1px solid #334155; border-radius: 8px; display: block;">
                    ${ticks}
                    <line x1="${margin}" y1="${margin + plotSize}" x2="${margin + plotSize}" y2="${margin + plotSize}" stroke="#f8fafc" stroke-width="1.5"/>
                    <line x1="${margin}" y1="${margin}" x2="${margin}" y2="${margin + plotSize}" stroke="#f8fafc" stroke-width="1.5"/>
                    <line x1="${margin}" y1="${margin + plotSize}" x2="${margin + plotSize}" y2="${margin}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4" opacity="0.8"/>
                    ${points}
                    <text x="${margin + plotSize / 2}" y="282" fill="#f8fafc" font-size="10" text-anchor="middle">Reference</text>
                    <text x="20" y="${margin + plotSize / 2}" fill="#f8fafc" font-size="10" transform="rotate(-90 20 ${margin + plotSize / 2})" text-anchor="middle">Instrument</text>
                </svg>
            `;
        };

        /** --- STUDY RUNNER ENGINE --- */
        function renderPrecisionRows(data) {
            runnerTableBody.innerHTML = '';
            for (let i = 0; i < data.wbc.length; i++) {
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>Sample ${i + 1}</td><td>${data.wbc[i].toFixed(2)}</td><td>${data.rbc[i].toFixed(2)}</td><td>${data.hgb[i].toFixed(1)}</td><td>${data.plt[i].toFixed(0)}</td>`;
                runnerTableBody.appendChild(tr);
            }
        }

        function buildLowVarianceSeries(mean, length) {
            return Array.from({ length }, (_, idx) => {
                const jitter = (Math.random() - 0.5) * 0.03;
                const stableFactor = 1 + jitter + ((idx % 3) - 1) * 0.007;
                return mean * stableFactor;
            });
        }

        function buildFailSeries(mean, length) {
            let arr = [];
            while (true) {
                arr = Array.from({ length }, (_, idx) => {
                    const factors = [1.18, 0.9, 1.45, 0.72, 1.25, 0.8, 1.52, 0.7, 1.28, 0.88, 1.38, 0.75];
                    const scale = factors[idx % factors.length];
                    return mean * scale * (1 + (Math.random() - 0.5) * 0.04);
                });
                const m = calcMean(arr); const s = calcSD(arr, m); const cv = calcCV(s, m);
                if (cv > 5) return arr;
            }
        }

        function applyPrecisionRunBias(data) {
            const keyMap = ['wbc', 'rbc', 'hgb', 'plt'];
            const runIndex = precisionRunCounter;
            precisionRunCounter += 1;

            if (runIndex === 0) {
                const badKey = keyMap[Math.floor(Math.random() * keyMap.length)];
                const baselineMeans = {};
                keyMap.forEach(key => { baselineMeans[key] = calcMean(data[key]); });
                keyMap.forEach(key => {
                    if (key === badKey) {
                        data[key] = buildFailSeries(baselineMeans[key], data[key].length);
                    } else {
                        data[key] = buildLowVarianceSeries(baselineMeans[key], data[key].length);
                    }
                });
                return badKey;
            }

            if (runIndex === 1) {
                keyMap.forEach(key => {
                    const mean = calcMean(data[key]);
                    data[key] = buildLowVarianceSeries(mean, data[key].length);
                });
                return null;
            }

            const shouldFail = Math.random() < 0.5;
            if (!shouldFail) {
                keyMap.forEach(key => {
                    const mean = calcMean(data[key]);
                    data[key] = buildLowVarianceSeries(mean, data[key].length);
                });
                return null;
            }

            const badKey = keyMap[Math.floor(Math.random() * keyMap.length)];
            const baselineMeans = {};
            keyMap.forEach(key => { baselineMeans[key] = calcMean(data[key]); });
            keyMap.forEach(key => {
                if (key === badKey) {
                    data[key] = buildFailSeries(baselineMeans[key], data[key].length);
                } else {
                    data[key] = buildLowVarianceSeries(baselineMeans[key], data[key].length);
                }
            });
            return badKey;
        }

        function launchStudyRunner(studyKey) {
            activeStudyKey = studyKey; const def = studyDefs[studyKey];
            const instData = ownedInstruments.find(i => i.id === verifyingInstrumentId); const catalogData = getCatalogItem(instData.catalogId);
            const isEsr = isEsrVerificationInstrument(instData);

            document.getElementById('runner-title').textContent = def.title; document.getElementById('runner-desc').textContent = def.desc;
            const machineIcon = document.getElementById('runner-machine-icon');
            machineIcon.innerHTML = catalogData.icon ? catalogData.icon : `<div style="background-color: ${catalogData.color}; width: 100%; height: 100%; border-radius: 8px; border: 4px solid #1e293b; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: bold; color: white;">${catalogData.abv}</div>`;
              
            setResultsTableForStudy(studyKey, isEsr);
            runnerTableBody.innerHTML = ''; runnerProgress.textContent = `Processing 0 / ${def.samples}`;
            runnerStats.innerHTML = 'Awaiting Data...'; runnerDecisions.style.display = 'none';
            runnerGraphContainer.style.display = 'none'; runnerGraphContainer.innerHTML = '';
            runnerLight.classList.add('active');

            verificationView.style.display = 'none'; studyRunnerView.style.display = 'flex';

            if (isEsr) {
                let currentSample = 0;
                const esrData = { esr: [], esrNorm: [], esrAbn: [] };
                const esrExtra = { refEsr: [], expectedAmr: [] };
                const shouldFailAccuracy = studyKey === 'Accuracy' && (accuracyRunCounter++ % 2 === 0);
                const shouldFailRef = studyKey === 'Reference' && (referenceRunCounter++ % 2 === 0);
                if (studyKey === 'Accuracy' || studyKey === 'Reference') scheduleGameSave();
                const refSamples = studyKey === 'Reference'
                    ? generateReferenceStudySamples(shouldFailRef ? [8, 34] : [1, 14])
                    : [];
                const amrLevels = [1, 30, 60, 95, 130];
                const interval = setInterval(() => {
                    currentSample++;
                    runnerProgress.textContent = `Processing ${currentSample} / ${def.samples}`;
                    const tr = document.createElement('tr');
                    if (studyKey === 'Accuracy') {
                        const refVal = 4 + Math.random() * 108;
                        const obsVal = shouldFailAccuracy
                            ? Math.max(1, 120 - refVal + (Math.random() - 0.5) * 6)
                            : Math.max(1, refVal * 1.01 + (Math.random() - 0.5) * 3.5);
                        esrExtra.refEsr.push(refVal);
                        esrData.esr.push(obsVal);
                        tr.innerHTML = `<td>${currentSample}</td><td>${refVal.toFixed(1)}</td><td>${obsVal.toFixed(1)}</td>`;
                    } else if (studyKey === 'Precision') {
                        const normVal = Math.max(1, 10 + (Math.random() - 0.5) * 1.4);
                        const abnVal = Math.max(10, 54 + (Math.random() - 0.5) * 4.0);
                        esrData.esrNorm.push(normVal);
                        esrData.esrAbn.push(abnVal);
                        tr.innerHTML = `<td>Sample ${currentSample}</td><td>${normVal.toFixed(1)}</td><td>${abnVal.toFixed(1)}</td>`;
                    } else if (studyKey === 'AMR') {
                        const level = amrLevels[currentSample - 1] ?? (currentSample * 25);
                        esrExtra.expectedAmr.push(level);
                        const obsVal = currentSample === 1 ? Math.max(0.5, 1 + Math.random() * 0.6) : level * (0.96 + Math.random() * 0.08);
                        esrData.esr.push(obsVal);
                        tr.innerHTML = `<td>${currentSample}</td><td>${obsVal.toFixed(1)}</td>`;
                    } else {
                        const val = Math.max(0, refSamples[currentSample - 1] ?? 7);
                        esrData.esr.push(val);
                        tr.innerHTML = `<td>${currentSample}</td><td>${val.toFixed(1)}</td>`;
                    }
                    runnerTableBody.insertBefore(tr, runnerTableBody.firstChild);

                    if (currentSample >= def.samples) {
                        clearInterval(interval);
                        runnerLight.classList.remove('active');
                        runnerProgress.textContent = 'Run Complete';
                        if (studyKey === 'Precision') {
                            const runIdx = precisionRunCounter++;
                            const failPrecision = runIdx === 0 || (runIdx > 1 && Math.random() < 0.5);
                            if (failPrecision) {
                                esrData.esrAbn = buildFailSeries(54, esrData.esrAbn.length);
                            } else {
                                esrData.esrNorm = buildLowVarianceSeries(10, esrData.esrNorm.length);
                                esrData.esrAbn = buildLowVarianceSeries(54, esrData.esrAbn.length);
                            }
                            runnerTableBody.innerHTML = '';
                            for (let i = 0; i < esrData.esrNorm.length; i++) {
                                const row = document.createElement('tr');
                                row.innerHTML = `<td>Sample ${i + 1}</td><td>${esrData.esrNorm[i].toFixed(1)}</td><td>${esrData.esrAbn[i].toFixed(1)}</td>`;
                                runnerTableBody.appendChild(row);
                            }
                        }
                        showStats(esrData, esrExtra, null, true);
                        runnerDecisions.style.display = 'flex';
                    }
                }, 100);
                return;
            }

            let currentSample = 0; let mockDataCache = { wbc: [], rbc: [], hgb: [], plt: [] };
            let extraData = { refWbc: [], refRbc: [], refHgb: [], refPlt: [], expectedAmr: [] };
            let accuracyFailureKey = null;
            if (studyKey === 'Accuracy') {
                accuracyFailureKey = accuracyRunCounter % 2 === 0 ? 'wbc' : null;
                accuracyRunCounter++;
                scheduleGameSave();
            }
            let referenceRunProfile = null;
            let referenceStudySamples = null;
            if (studyKey === 'Reference') {
                referenceRunProfile = referenceRunCounter % 2 === 0 ? 'discordant' : 'male';
                referenceRunCounter++;
                referenceStudySamples = Object.fromEntries(Object.entries(referenceIntervalProfiles[referenceRunProfile]).map(([key, range]) => [key, generateReferenceStudySamples(range)]));
                scheduleGameSave();
            }
            const measureAccuracy = (reference, min, max, shouldFail) => {
                const center = (min + max) / 2;
                const jitter = (Math.random() - 0.5) * (max - min) * 0.02;
                return shouldFail ? center * 2 - reference + jitter : reference * 1.01 + jitter;
            };
            const interval = setInterval(() => {
                currentSample++; runnerProgress.textContent = `Processing ${currentSample} / ${def.samples}`;
                let wbc, rbc, hgb, plt; let sampleLabel = currentSample;
                 
                if (studyKey === 'Accuracy') {
                    let refWbc = (Math.random() * 20 + 2); let refRbc = (4.8 + (Math.random() - 0.5) * 0.4); let refHgb = (14.0 + (Math.random() - 0.5) * 1.0); let refPlt = 250 + (Math.random() - 0.5) * 50;
                    extraData.refWbc.push(refWbc); extraData.refRbc.push(refRbc); extraData.refHgb.push(refHgb); extraData.refPlt.push(refPlt);
                    wbc = measureAccuracy(refWbc, 2, 22, accuracyFailureKey === 'wbc').toFixed(2);
                    rbc = measureAccuracy(refRbc, 4.6, 5.0, accuracyFailureKey === 'rbc').toFixed(2);
                    hgb = measureAccuracy(refHgb, 13.5, 14.5, accuracyFailureKey === 'hgb').toFixed(1);
                    plt = measureAccuracy(refPlt, 225, 275, accuracyFailureKey === 'plt').toFixed(0);
                }
                else if (studyKey === 'AMR') {
                    let level = (currentSample - 1) * 20; // 0, 20, 40, 60, 80
                    extraData.expectedAmr.push(level);
                    wbc = currentSample === 1 ? (Math.random() * 0.1).toFixed(2) : (level * (0.95 + Math.random() * 0.1)).toFixed(2);
                    rbc = (4.8).toFixed(2); hgb = (14.0).toFixed(1); plt = 250; // Keep others static to show focus on WBC
                }
                else if (studyKey === 'Reference') {
                    wbc = referenceStudySamples.wbc[currentSample - 1].toFixed(2);
                    rbc = referenceStudySamples.rbc[currentSample - 1].toFixed(2);
                    hgb = referenceStudySamples.hgb[currentSample - 1].toFixed(1);
                    plt = referenceStudySamples.plt[currentSample - 1].toFixed(0);
                }
                else {
                    wbc = (7.5 + (Math.random() - 0.5) * 1.5).toFixed(2); rbc = (4.8 + (Math.random() - 0.5) * 0.4).toFixed(2);
                    hgb = (14.0 + (Math.random() - 0.5) * 1.0).toFixed(1); plt = Math.floor(250 + (Math.random() - 0.5) * 50);
                }

                mockDataCache.wbc.push(parseFloat(wbc)); mockDataCache.rbc.push(parseFloat(rbc)); mockDataCache.hgb.push(parseFloat(hgb)); mockDataCache.plt.push(parseInt(plt));

                const tr = document.createElement('tr');
                if (studyKey === 'Accuracy') {
                    tr.innerHTML = `<td>${sampleLabel}</td><td>${extraData.refWbc[currentSample - 1].toFixed(2)}</td><td>${wbc}</td><td>${extraData.refRbc[currentSample - 1].toFixed(2)}</td><td>${rbc}</td><td>${extraData.refHgb[currentSample - 1].toFixed(1)}</td><td>${hgb}</td><td>${extraData.refPlt[currentSample - 1].toFixed(0)}</td><td>${plt}</td>`;
                } else {
                    tr.innerHTML = `<td>${sampleLabel}</td><td>${wbc}</td><td>${rbc}</td><td>${hgb}</td><td>${plt}</td>`;
                }
                runnerTableBody.insertBefore(tr, runnerTableBody.firstChild);

                if (currentSample >= def.samples) {
                    clearInterval(interval); runnerLight.classList.remove('active'); runnerProgress.textContent = "Run Complete";
                    if (studyKey === 'Precision') {
                        const precisionFailureKey = applyPrecisionRunBias(mockDataCache);
                        renderPrecisionRows(mockDataCache);
                        showStats(mockDataCache, extraData, precisionFailureKey);
                    } else {
                        showStats(mockDataCache, extraData); 
                    }
                    runnerDecisions.style.display = 'flex'; 
                }
            }, 100); // Speeds up the rendering for 40-sample accuracy runs
        }

        function showStats(data, extraData, precisionFailureKey = null, isEsr = false) {
            if (isEsr) {
                if (activeStudyKey === 'Precision') {
                    const nM = calcMean(data.esrNorm), nS = calcSD(data.esrNorm, nM), nC = calcCV(nS, nM);
                    const aM = calcMean(data.esrAbn), aS = calcSD(data.esrAbn, aM), aC = calcCV(aS, aM);
                    runnerStats.innerHTML = `
                        <div style="color: var(--accent-color); font-weight: bold; margin-bottom: 5px;">ESR Precision Statistics Summary (IFU limit &le; 10% CV):</div>
                        <table class="stats-grid">
                            <tr><th>Control</th><th>Mean (mm/hr)</th><th>SD</th><th>%CV</th></tr>
                            <tr><td>ESR Normal</td><td>${nM.toFixed(1)}</td><td>${nS.toFixed(2)}</td><td>${nC.toFixed(2)}%</td></tr>
                            <tr><td>ESR Abnormal</td><td>${aM.toFixed(1)}</td><td>${aS.toFixed(2)}</td><td>${aC.toFixed(2)}%</td></tr>
                        </table>
                    `;
                } else if (activeStudyKey === 'Accuracy') {
                    const rEsr = pearsonR(extraData.refEsr, data.esr);
                    runnerStats.innerHTML = `
                        Run Complete.<br>
                        <span style="color: var(--accent-color); font-weight:bold;">ESR vs Westergren Correlation (R) = ${rEsr.toFixed(4)}</span><br>
                        <span style="color: var(--warning-color);">Review correlation against IFU limits (must be &ge; 0.95).</span>
                    `;
                    runnerGraphContainer.style.display = 'flex';
                    buildAccuracyGraphSet(extraData, data, true);
                } else if (activeStudyKey === 'AMR') {
                    const rVal = pearsonR(extraData.expectedAmr, data.esr);
                    runnerStats.innerHTML = `Run Complete.<br><span style="color: var(--accent-color); font-weight:bold;">ESR Linearity 1–130 mm/hr (R) = ${rVal.toFixed(4)}</span><br><span style="color: var(--warning-color);">Verify linear agreement across the Analytical Measurement Range.</span>`;
                    runnerGraphContainer.style.display = 'flex';
                    runnerGraphContainer.innerHTML = buildSVGPlot(extraData.expectedAmr, data.esr, 'Expected ESR (mm/hr)', 'Observed ESR (mm/hr)');
                } else if (activeStudyKey === 'Reference') {
                    const tr = document.createElement('tr');
                    tr.style.backgroundColor = 'rgba(56, 189, 248, 0.15)'; tr.style.color = 'var(--accent-color)'; tr.style.fontWeight = 'bold';
                    tr.innerHTML = `<td>Calc. Ref. Int.</td><td>${calcRI(data.esr)} mm/hr</td>`;
                    runnerTableBody.insertBefore(tr, runnerTableBody.firstChild);
                    runnerStats.innerHTML = 'Run Complete. Compare against adult male reference interval (0–15 mm/hr).';
                }
                return;
            }
            if (activeStudyKey === 'Precision') {
                const wM = calcMean(data.wbc), wS = calcSD(data.wbc, wM), wC = calcCV(wS, wM);
                const rM = calcMean(data.rbc), rS = calcSD(data.rbc, rM), rC = calcCV(rS, rM);
                const hM = calcMean(data.hgb), hS = calcSD(data.hgb, hM), hC = calcCV(hS, hM);
                const pM = calcMean(data.plt), pS = calcSD(data.plt, pM), pC = calcCV(pS, pM);

                runnerStats.innerHTML = `
                    <div style="color: var(--accent-color); font-weight: bold; margin-bottom: 5px;">Precision Statistics Summary:</div>
                    <table class="stats-grid">
                        <tr><th>Param</th><th>Mean</th><th>SD</th><th>%CV</th></tr>
                        <tr><td>WBC</td><td>${wM.toFixed(2)}</td><td>${wS.toFixed(2)}</td><td>${wC.toFixed(2)}%</td></tr>
                        <tr><td>RBC</td><td>${rM.toFixed(2)}</td><td>${rS.toFixed(2)}</td><td>${rC.toFixed(2)}%</td></tr>
                        <tr><td>HGB</td><td>${hM.toFixed(1)}</td><td>${hS.toFixed(2)}</td><td>${hC.toFixed(2)}%</td></tr>
                        <tr><td>PLT</td><td>${pM.toFixed(0)}</td><td>${pS.toFixed(1)}</td><td>${pC.toFixed(2)}%</td></tr>
                    </table>
                `;
            } 
            else if (activeStudyKey === 'Accuracy') {
                const rWbc = pearsonR(extraData.refWbc, data.wbc);
                const rRbc = pearsonR(extraData.refRbc, data.rbc);
                const rHgb = pearsonR(extraData.refHgb, data.hgb);
                const rPlt = pearsonR(extraData.refPlt, data.plt);
                runnerStats.innerHTML = `
                    Run Complete. <br>
                    <span style="color: var(--accent-color); font-weight:bold;">WBC Correlation (R) = ${rWbc.toFixed(4)}</span><br>
                    <span style="color: var(--accent-color); font-weight:bold;">RBC Correlation (R) = ${rRbc.toFixed(4)}</span><br>
                    <span style="color: var(--accent-color); font-weight:bold;">HGB Correlation (R) = ${rHgb.toFixed(4)}</span><br>
                    <span style="color: var(--accent-color); font-weight:bold;">PLT Correlation (R) = ${rPlt.toFixed(4)}</span><br>
                    <span style="color: var(--warning-color);">Review correlation against IFU limits (must be &ge; 0.95).</span>
                `;
                runnerGraphContainer.style.display = 'flex';
                buildAccuracyGraphSet(extraData, data);
            }
            else if (activeStudyKey === 'AMR') {
                const rVal = pearsonR(extraData.expectedAmr, data.wbc);
                runnerStats.innerHTML = `Run Complete. <br><span style="color: var(--accent-color); font-weight:bold;">Linearity (R) = ${rVal.toFixed(4)}</span><br><span style="color: var(--warning-color);">Ensure visually linear correlation across the Analytical Measurement Range.</span>`;
                runnerGraphContainer.style.display = 'flex';
                runnerGraphContainer.innerHTML = buildSVGPlot(extraData.expectedAmr, data.wbc, "Expected Calibration Level", "Observed Level");
            }
            else if (activeStudyKey === 'Reference') {
                // Add Reference Interval summary row to the very top of the table
                const tr = document.createElement('tr');
                tr.style.backgroundColor = 'rgba(56, 189, 248, 0.15)'; tr.style.color = 'var(--accent-color)'; tr.style.fontWeight = 'bold';
                tr.innerHTML = `<td>Calc. Ref. Int.</td><td>${calcRI(data.wbc)}</td><td>${calcRI(data.rbc)}</td><td>${calcRI(data.hgb)}</td><td>${calcRI(data.plt)}</td>`;
                runnerTableBody.insertBefore(tr, runnerTableBody.firstChild);
                runnerStats.innerHTML = 'Run Complete.';
            }
            else {
                runnerStats.innerHTML = `Run Complete. <br><span style="color: var(--warning-color);">Please review the data in the table above and compare it to the IFU limits before accepting.</span>`;
            }
        }

        function finalizeStudy(didAccept) {
            const instData = ownedInstruments.find(i => i.id === verifyingInstrumentId);
            instData.studies[activeStudyKey] = didAccept ? 'Pass' : 'Fail';
            const allPassed = requiredVerificationStudies.every(key => instData.studies[key] === 'Pass');
            if (allPassed) {
                instData.verification = 'Complete';
                instData.status = 'Offline';
                renderOwnedInstrumentSprites();
                recordTurnEvent({ category: 'event', severity: 'info', title: `Method Verification Complete: ${instData.name}`, detail: `All 4 CLIA verification studies (Precision, Accuracy, AMR, Reference) passed for ${instData.name}.` });
                alert(`${instData.name} has passed all verification studies. It remains OFFLINE until you switch it online from the workstation page.`);
            }
            studyRunnerView.style.display = 'none';
            if (allPassed) { verifyingInstrumentId = null; } else { renderStudyButtons(instData); verificationView.style.display = 'flex'; }
            populateRoster();
            scheduleGameSave();
        }
        function triggerQcFailureForInstrument(inst, scenario, analyte) {
            const digits = analyte.key === 'Platelets' || analyte.key === 'Hemoglobin' || analyte.key.startsWith('ESR') ? 1 : 2;
            const points = scenario.offsets.map((sdOffset, idx) => ({
                label: idx === scenario.offsets.length - 1 ? `Day ${currentDay}` : `D-${scenario.offsets.length - 1 - idx}`,
                value: Number((analyte.target + sdOffset * analyte.sd).toFixed(digits))
            }));
            inst.activeQcIssue = {
                id: `qc_fail_${currentDay}_${inst.id}`,
                day: currentDay,
                analyteKey: analyte.key,
                analyteLabel: analyte.label,
                target: analyte.target,
                sd: analyte.sd,
                digits,
                rule: scenario.rule,
                ruleLabel: scenario.ruleLabel,
                errorType: scenario.errorType,
                title: scenario.title,
                description: scenario.description,
                hint: scenario.hint,
                points,
                violatingIndices: [...scenario.violatingIndices],
                rerunPending: false,
                resolved: false
            };
            inst.qc = 'Failed';
            const qcDate = getQcDateFromDay(currentDay);
            const lastVal = points[points.length - 1].value;
            inst.qcHistory[analyte.key]?.push({
                day: qcDate.dayOfMonth,
                date: new Date(qcDate.year, qcDate.monthIndex, qcDate.dayOfMonth).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                monthKey: qcDate.monthKey,
                value: lastVal
            });
            recordTurnEvent({
                category: 'qc',
                severity: 'critical',
                title: `Failed QC on ${inst.name} (${scenario.ruleLabel} · ${analyte.label})`,
                detail: `${scenario.title}: ${scenario.description}`,
                actionType: 'troubleshoot_qc',
                targetId: inst.id
            });
            renderOwnedInstrumentSprites();
        }

        function updateQCDataOnDayAdvance() {
            ownedInstruments.forEach(inst => {
                if (isWaivedInstrument(inst) || !isInstrumentVerified(inst)) return;
                ensureQcHistory(inst);
                const qcDate = getQcDateFromDay(currentDay);
                const analytes = getInstrumentAnalytes(inst);

                // Handle active QC failures & next-day re-runs
                if (inst.activeQcIssue && !inst.activeQcIssue.resolved) {
                    const issue = inst.activeQcIssue;
                    if (issue.rerunPending) {
                        issue.rerunPending = false;
                        const clears = issue.errorType === 'random' ? Math.random() < 0.78 : false;
                        if (clears) {
                            inst.activeQcIssue = null;
                            inst.qc = 'Pass';
                            recordTurnEvent({
                                category: 'event',
                                severity: 'info',
                                title: `Re-run QC Passed: ${inst.name}`,
                                detail: `Today's repeat ${issue.analyteLabel} control returned within ±1 SD — the prior ${issue.ruleLabel} was an isolated random outlier.`
                            });
                            renderOwnedInstrumentSprites();
                        } else {
                            const repeatOffset = issue.errorType === 'mechanical' ? -2.4 : 2.5;
                            const repeatVal = Number((issue.target + repeatOffset * issue.sd).toFixed(issue.digits));
                            issue.points.push({ label: `Day ${currentDay}`, value: repeatVal });
                            if (issue.points.length > 14) {
                                issue.points.shift();
                                issue.violatingIndices = issue.violatingIndices.map(i => i - 1).filter(i => i >= 0);
                            }
                            issue.violatingIndices.push(issue.points.length - 1);
                            issue.day = currentDay;
                            recordTurnEvent({
                                category: 'qc',
                                severity: 'critical',
                                title: `Recurring Failed QC on ${inst.name} (${issue.ruleLabel} · ${issue.analyteLabel})`,
                                detail: `Today's repeat QC failed again (${repeatVal}). Re-running alone did not fix this ${issue.errorType} issue — troubleshoot the analyzer now.`,
                                actionType: 'troubleshoot_qc',
                                targetId: inst.id
                            });
                            renderOwnedInstrumentSprites();
                            return;
                        }
                    } else if (inst.status === 'Online') {
                        recordTurnEvent({
                            category: 'qc',
                            severity: 'critical',
                            title: `Unresolved Failed QC on ${inst.name} (${issue.ruleLabel} · ${issue.analyteLabel})`,
                            detail: `${inst.name} is still running with an unresolved ${issue.ruleLabel}. Click Troubleshoot to inspect the graph and correct the issue.`,
                            actionType: 'troubleshoot_qc',
                            targetId: inst.id
                        });
                    }
                } else if (inst.status === 'Online' && inst.qcEnrolled && Math.random() < 0.07) {
                    const scenario = QC_FAILURE_SCENARIOS[Math.floor(Math.random() * QC_FAILURE_SCENARIOS.length)];
                    const analyte = analytes[Math.floor(Math.random() * analytes.length)];
                    triggerQcFailureForInstrument(inst, scenario, analyte);
                    return;
                }

                analytes.forEach(analyte => {
                    const series = inst.qcHistory[analyte.key];
                    const variation = (Math.random() - 0.5) * analyte.sd * 1.2;
                    const value = Math.min(Math.max(analyte.target + variation, analyte.target - (2 * analyte.sd)), analyte.target + (2 * analyte.sd));
                    series.push({
                        day: qcDate.dayOfMonth,
                        date: new Date(qcDate.year, qcDate.monthIndex, qcDate.dayOfMonth).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                        monthKey: qcDate.monthKey,
                        value: Number(value.toFixed(analyte.key === 'Platelets' || analyte.key === 'Hemoglobin' ? 1 : 2))
                    });
                });
                const nonWaived = ownedInstruments.filter(i => !isWaivedInstrument(i));
                complianceState.ptEnrollment = nonWaived.length > 0 && nonWaived.every(i => i.ptEnrolled);
            });
        }
        /** --- TOOLBOX / HEMATOLOGY ANALYZER SIMULATOR --- */
        const analyzerParameters = [
            { key: 'wbc', label: 'WBC', unit: '10³ cells/µL', digits: 2, technical: '0.05–400', reference: { female: [4, 10], male: [4, 10] }, group: 'CBC' },
            { key: 'rbc', label: 'RBC', unit: '10⁶ cells/µL', digits: 2, technical: '0.005–8.5', reference: { female: [4, 5.2], male: [4.5, 5.9] }, group: 'CBC' },
            { key: 'hgb', label: 'Hemoglobin (HGB)', unit: 'g/dL', digits: 1, technical: '0.10–25.50', reference: { female: [12, 16], male: [13, 16.5] }, group: 'CBC' },
            { key: 'hct', label: 'Hematocrit (HCT)', unit: '%', digits: 1, critical: { operator: '<', value: 18 }, reference: { female: [35, 45], male: [39, 49] }, group: 'CBC' },
            { key: 'mcv', label: 'MCV', unit: 'fL', digits: 1, technical: '50–150', reference: { female: [78, 100], male: [78, 100] }, group: 'CBC' },
            { key: 'mch', label: 'MCH', unit: 'pg', digits: 1, reference: { female: [26, 34], male: [26, 34] }, group: 'CBC' },
            { key: 'mchc', label: 'MCHC', unit: 'g/dL', digits: 1, reference: { female: [31, 37], male: [31, 37] }, group: 'CBC' },
            { key: 'rdw', label: 'RDW-CV', unit: '%', digits: 1, technical: '10–40', reference: { female: [11, 14], male: [11, 14] }, group: 'CBC' },
            { key: 'platelets', label: 'Platelets (PLT)', unit: '10³ cells/µL', digits: 0, technical: '3–3000', critical: { operator: '<=', value: 10 }, reference: { female: [150, 450], male: [150, 450] }, group: 'CBC' },
            { key: 'mpv', label: 'MPV', unit: 'fL', digits: 1, technical: '5–25', reference: { female: [6, 10], male: [6, 10] }, group: 'CBC' },
            { key: 'neutrophils', label: 'Neutrophils %', unit: '%', digits: 1, reference: { female: [40, 80], male: [40, 80] }, group: 'Differential (%)' },
            { key: 'lymphocytes', label: 'Lymphocytes %', unit: '%', digits: 1, reference: { female: [20, 45], male: [20, 45] }, group: 'Differential (%)' },
            { key: 'monocytes', label: 'Monocytes %', unit: '%', digits: 1, reference: { female: [2, 10], male: [2, 10] }, group: 'Differential (%)' },
            { key: 'eosinophils', label: 'Eosinophils %', unit: '%', digits: 1, group: 'Differential (%)' },
            { key: 'basophils', label: 'Basophils %', unit: '%', digits: 1, group: 'Differential (%)' },
            { key: 'neutrophilsAbs', label: 'Neutrophils absolute', unit: '10³ cells/µL', digits: 2, reference: { female: [1.7, 7], male: [1.7, 7] }, group: 'Differential (absolute)' },
            { key: 'lymphocytesAbs', label: 'Lymphocytes absolute', unit: '10³ cells/µL', digits: 2, reference: { female: [1, 3.2], male: [1, 3.2] }, group: 'Differential (absolute)' },
            { key: 'monocytesAbs', label: 'Monocytes absolute', unit: '10³ cells/µL', digits: 2, reference: { female: [0.2, 0.7], male: [0.2, 0.7] }, group: 'Differential (absolute)' },
            { key: 'eosinophilsAbs', label: 'Eosinophils absolute', unit: '10³ cells/µL', digits: 2, reference: { female: [0.03, 0.46], male: [0.03, 0.46] }, group: 'Differential (absolute)' },
            { key: 'basophilsAbs', label: 'Basophils absolute', unit: '10³ cells/µL', digits: 2, reference: { female: [0.02, 0.09], male: [0.02, 0.09] }, group: 'Differential (absolute)' },
            { key: 'nrbc', label: 'NRBC', unit: '/100 WBC', digits: 1, technical: '0–600', reference: { female: [0, 0], male: [0, 0] }, group: 'Other' }
        ];
        const analyzerFlagOptions = ['Imm Grans', 'NE Blast', 'Ly Blast', 'Variant LY', 'MO Blast'];
        let analyzerResults = null;
        let analyzerFlags = [];

        function openToolbox() {
            if (activeInstrument) return;
            document.getElementById('toolbox-modal').style.display = 'flex';
        }
        function closeToolbox() {
            document.getElementById('toolbox-modal').style.display = 'none';
        }
        function openHematologyAnalyzer() {
            closeToolbox();
            document.getElementById('analyzer-view').style.display = 'block';
            if (!analyzerResults) generateRandomCBC();
        }
        function closeHematologyAnalyzer() {
            document.getElementById('analyzer-view').style.display = 'none';
        }
        function renderAnalyzerResults() {
            const body = document.getElementById('analyzer-results-body');
            if (!analyzerResults) {
                body.innerHTML = '';
                return;
            }
            let previousGroup = '';
            body.innerHTML = analyzerParameters.map(parameter => {
                const value = analyzerResults[parameter.key];
                const manualReview = getManualReviewReasons().some(reason => reason.key === parameter.key);
                const designation = getReferenceDesignation(parameter, value);
                const groupHeading = parameter.group !== previousGroup ? `<tr class="analyzer-group-heading"><th colspan="7">${parameter.group}</th></tr>` : '';
                previousGroup = parameter.group;
                const displayValue = Number.isFinite(value) ? Number(value).toFixed(parameter.digits) : '';
                const resultCell = Number.isFinite(value) ? `<input type="number" step="any" aria-label="${parameter.label} result" value="${displayValue}" onchange="updateAnalyzerResult('${parameter.key}', this.value)">` : '<span class="analyzer-result-pending">—</span>';
                const reviewText = manualReview ? '<span class="manual-review-tag">REVIEW</span>' : '';
                const designationClass = designation === '!' ? 'critical' : designation.toLowerCase();
                const designationText = designation ? `<strong class="range-designation ${designationClass}">${designation}</strong>` : '—';
                const range = getAnalyzerReferenceRange(parameter);
                const referenceText = range ? `${formatAnalyzerRangeValue(range[0])}–${formatAnalyzerRangeValue(range[1])}` : '—';
                const criticalOperator = parameter.critical?.operator === '<=' ? '≤' : parameter.critical?.operator;
                const criticalText = parameter.critical ? `${criticalOperator} ${formatAnalyzerRangeValue(parameter.critical.value)}` : '—';
                return `${groupHeading}<tr><td>${parameter.label}</td><td class="${manualReview || designation ? 'out-of-range' : ''}">${resultCell}</td><td>${parameter.unit}</td><td>${parameter.technical || '—'}</td><td>${criticalText}</td><td>${referenceText}</td><td><span class="designation-cell">${designationText}${reviewText}</span></td></tr>`;
            }).join('');
            renderAnalyzerFlags();
        }
        function getAnalyzerReferenceRange(parameter) {
            if (!parameter.reference) return null;
            return parameter.reference[document.getElementById('analyzer-sex').value] || null;
        }
        function formatAnalyzerRangeValue(value) {
            return Number(value).toLocaleString('en-US', { maximumFractionDigits: 2 });
        }
        function getReferenceDesignation(parameter, value) {
            if (!Number.isFinite(value)) return '';
            const reportedValue = Number(value.toFixed(parameter.digits));
            if (parameter.critical && (parameter.critical.operator === '<' ? reportedValue < parameter.critical.value : reportedValue <= parameter.critical.value)) return '!';
            const range = getAnalyzerReferenceRange(parameter);
            if (!range) return '';
            if (reportedValue < range[0]) return 'L';
            if (reportedValue > range[1]) return 'H';
            return '';
        }
        function updateAnalyzerResult(key, rawValue) {
            const value = Number(rawValue);
            if (!analyzerResults || !Number.isFinite(value)) return;
            analyzerResults[key] = value;
            if (key === 'wbc') updateAbsoluteDifferential();
            else {
                const differential = analyzerParameters.find(parameter => parameter.key === key);
                if (differential && differential.group === 'Differential (%)') updateAbsoluteDifferential(key);
            }
            renderAnalyzerResults();
        }
        function updateAbsoluteDifferential(changedPercentKey = null) {
            const percentKeys = ['neutrophils', 'lymphocytes', 'monocytes', 'eosinophils', 'basophils'];
            percentKeys.forEach(key => {
                if (changedPercentKey && key !== changedPercentKey) return;
                const percentage = analyzerResults[key];
                analyzerResults[`${key}Abs`] = Number.isFinite(analyzerResults.wbc) && Number.isFinite(percentage)
                    ? analyzerResults.wbc * percentage / 100
                    : undefined;
            });
        }
        function renderAnalyzerFlags() {
            const list = document.getElementById('analyzer-flags-list');
            list.innerHTML = analyzerFlags.map(flag => `<li>${flag}</li>`).join('');
            document.querySelector('.analyzer-flags-card').classList.toggle('has-flags', analyzerFlags.length > 0);
        }
        function generateRandomCBC() {
            const sex = document.getElementById('analyzer-sex').value;
            const femaleProfile = sex === 'female';
            const rbc = femaleProfile ? randomBetween(4.05, 5.15) : randomBetween(4.55, 5.8);
            const hgb = femaleProfile ? randomBetween(12.1, 15.8) : randomBetween(13.1, 16.3);
            const hct = Math.min(femaleProfile ? 45 : 49, Math.max(femaleProfile ? 35 : 39, (hgb * 3) + randomBetween(-1.4, 1.4)));
            const mcv = randomBetween(80, 98);
            const diffParts = [randomBetween(52, 69), randomBetween(22, 37), randomBetween(4, 9), randomBetween(1, 4), randomBetween(0.2, 1.1)];
            const diffTotal = diffParts.reduce((sum, value) => sum + value, 0);
            analyzerResults = {
                wbc: randomBetween(4.2, 9.8), rbc, hgb, hct, mcv,
                mch: hgb * 10 / rbc, mchc: hgb * 100 / hct, rdw: randomBetween(11.2, 13.9),
                platelets: randomBetween(155, 390),
                mpv: randomBetween(6.2, 9.8),
                neutrophils: diffParts[0] / diffTotal * 100,
                lymphocytes: diffParts[1] / diffTotal * 100,
                monocytes: diffParts[2] / diffTotal * 100,
                eosinophils: diffParts[3] / diffTotal * 100,
                basophils: diffParts[4] / diffTotal * 100,
                nrbc: 0
            };
            updateAbsoluteDifferential();
            analyzerFlags = Math.random() < 0.14
                ? [analyzerFlagOptions[Math.floor(Math.random() * analyzerFlagOptions.length)]]
                : [];
            renderAnalyzerResults();
        }
        function randomBetween(min, max) {
            return min + (Math.random() * (max - min));
        }
        function getManualReviewReasons() {
            if (!analyzerResults) return [];
            const results = analyzerResults;
            const reasons = [];
            const addIf = (condition, key, message) => { if (condition) reasons.push({ key, message }); };
            addIf(Number.isFinite(results.wbc) && results.wbc < 1.5, 'wbc', 'WBC is below 1.5 × 10³/µL.');
            addIf(Number.isFinite(results.wbc) && results.wbc > 25, 'wbc', 'WBC is above 25 × 10³/µL.');
            addIf(Number.isFinite(results.platelets) && results.platelets < 100, 'platelets', 'Platelets are below 100 × 10³/µL.');
            addIf(Number.isFinite(results.hct) && results.hct < 18, 'hct', 'HCT is below the critical value of 18%.');
            addIf(Number.isFinite(results.hgb) && Number.isFinite(results.hct) && Math.abs((results.hgb * 3) - results.hct) > 3, 'hgb', 'HGB × 3 does not agree with HCT within ±3.');
            addIf(Number.isFinite(results.mchc) && results.mchc > 38, 'mchc', 'MCHC is above 38 g/dL.');
            addIf(Number.isFinite(results.mcv) && results.mcv < 60, 'mcv', 'MCV is below 60 fL.');
            addIf(Number.isFinite(results.mcv) && results.mcv > 110, 'mcv', 'MCV is above 110 fL.');
            addIf(Number.isFinite(results.rdw) && results.rdw > 23, 'rdw', 'RDW is above 23.0%.');
            addIf(Number.isFinite(results.neutrophils) && (results.neutrophils < 5 || results.neutrophils > 95), 'neutrophils', 'Neutrophils are outside 5.0–95.0%.');
            addIf(Number.isFinite(results.lymphocytes) && (results.lymphocytes < 5 || results.lymphocytes > 55), 'lymphocytes', 'Lymphocytes are outside 5.0–55.0%.');
            addIf(Number.isFinite(results.monocytes) && results.monocytes > 20, 'monocytes', 'Monocytes are above 20.0%.');
            addIf(Number.isFinite(results.eosinophils) && results.eosinophils > 20, 'eosinophils', 'Eosinophils are above 20.0%.');
            addIf(Number.isFinite(results.basophils) && results.basophils > 3, 'basophils', 'Basophils are above 3.0%.');
            addIf(Number.isFinite(results.nrbc) && results.nrbc > 5, 'nrbc', 'NRBC is above 5.0 per 100 WBC.');
            if (analyzerFlags.length) reasons.push({ key: 'flags', message: `Analyzer flag(s) present: ${analyzerFlags.join(', ')}.` });
            return reasons;
        }
        function checkManualReview() {
            const reasons = getManualReviewReasons();
            if (reasons.length) showManualReview(reasons);
            else {
                document.getElementById('manual-review-title').textContent = 'No manual review required';
                document.getElementById('manual-review-message').textContent = 'No entered CBC results meet the simulator criteria.';
                document.getElementById('manual-review-reasons').innerHTML = '';
                document.getElementById('manual-review-modal').classList.add('no-review');
                document.getElementById('manual-review-modal').style.display = 'flex';
            }
        }
        function showManualReview(reasons) {
            document.getElementById('manual-review-title').textContent = 'Manual review required';
            document.getElementById('manual-review-message').textContent = 'One or more results meet the manual review criteria. Route this CBC for manual review.';
            document.getElementById('manual-review-reasons').innerHTML = `<ul>${reasons.map(reason => `<li>${reason.message}</li>`).join('')}</ul>`;
            document.getElementById('manual-review-modal').classList.remove('no-review');
            document.getElementById('manual-review-modal').style.display = 'flex';
        }
        function closeManualReview() {
            document.getElementById('manual-review-modal').style.display = 'none';
            document.getElementById('manual-review-modal').classList.remove('no-review');
        }
        function openManualCriteria() {
            document.getElementById('manual-criteria-modal').style.display = 'flex';
        }
        function closeManualCriteria() {
            document.getElementById('manual-criteria-modal').style.display = 'none';
        }

        initGame();
        let floorResizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(floorResizeTimer);
            floorResizeTimer = setTimeout(() => {
                if (ownedInstruments.length) renderOwnedInstrumentSprites();
            }, 120);
        });
        window.addEventListener('pagehide', saveGame);
        window.addEventListener('beforeunload', saveGame);
        setInterval(saveGame, 3000);
    
