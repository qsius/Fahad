const ex = (name, sets, reps, proven = false, id = name) => ({ id, name, sets, reps, proven });

export const DAYS = {
  'Chest & back': [
    ex('Incline dumbbell press', 3, '6-12'), ex('Flat machine press', 3, '6-12'), ex('Cable fly', 3, '8-12'),
    ex('Lat pulldown', 3, '6-12'), ex('Chest-supported row', 3, '6-12'), ex('Seated cable row', 3, '8-12'),
  ],
  'Arms & shoulders': [
    ex('Dumbbell shoulder press', 3, '6-12'), ex('Cable lateral raise', 3, '10-15'), ex('Reverse pec deck', 3, '10-15'),
    ex('Preacher curl', 3, '8-12'), ex('Incline curl', 3, '8-12'), ex('Hammer curl', 3, '8-12'),
    ex('Overhead cable extension', 3, '8-12', true), ex('Pushdown', 2, '8-12'), ex('Skull crusher', 3, '8-12'),
    ex('Wrist curl', 2, '10-15'), ex('Reverse wrist curl', 2, '10-15'), ex('Reverse curl', 2, '10-15'),
  ],
  'Legs & abs': [
    ex('Hack squat', 3, '6-12'), ex('Leg extension', 3, '8-12'), ex('Bulgarian split squat', 3, '8-12'),
    ex('Seated leg curl (heavy)', 3, '6-10', true), ex('Romanian deadlift', 3, '6-10'), ex('Seated leg curl (light)', 2, '10-15', true),
    ex('Cable crunch', 3, '10-15'), ex('Hanging leg raise', 3, '10-15'), ex('Ab wheel', 2, '8-15'),
  ],
};
