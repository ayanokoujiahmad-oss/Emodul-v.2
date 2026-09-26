import fs from 'fs';
import path from 'path';

const names = [
  "Anindita Zahra",
  "Nayyara Anggun Zhafira",
  "Adelia Azzahra",
  "Nadhira Orlin",
  "Dafa Zen Nofersa",
  "Kaysha Putri Ardani",
  "Alikanaylaputri",
  "James Alexsander",
  "Mahirah Qurrotaayyun",
  "Alfaris",
  "Jesslyn Revita Sintara",
  "Kinara Azzalea Afsheen",
  "Andaluzia",
  "Malik Al Rasit",
  "M ArJuna D",
  "Algazali",
  "Weni Zahra",
  "Ola Aprilia Cahya",
  "Farzan Said Kadry",
  "Felix agustinus",
  "Keysa Zea Ramadhani",
  "Diego",
  "Fatir Hanan Pradana",
  "Luqman",
  "Derlin Sihotang"
];

const usernamesMap = new Map();
const students = names.map((name, index) => {
  const cleanName = name.replace(/\s+/g, ' ').trim();
  let baseUsername = cleanName.split(' ')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
  if (baseUsername === 'm') {
    baseUsername = 'arjuna';
  }
  if (baseUsername === 'anindita') {
    baseUsername = 'anindita.zahra';
  }
  let username = baseUsername;
  let count = 1;
  while (usernamesMap.has(username)) {
    count++;
    username = `${baseUsername}${count}`;
  }
  usernamesMap.set(username, true);

  // Generate avatarEmoji (initials)
  const parts = cleanName.split(' ');
  let avatarEmoji = '';
  if (parts.length >= 2) {
    avatarEmoji = (parts[0][0] + parts[1][0]).toUpperCase();
  } else if (parts.length === 1 && parts[0].length >= 2) {
    avatarEmoji = parts[0].substring(0, 2).toUpperCase();
  } else {
    avatarEmoji = 'ST';
  }

  const idNum = String(index + 1).padStart(3, '0');

  return {
    id: `demo-acc-5-` + idNum,
    username,
    password: '123456',
    passwordHash: '123456',
    displayName: cleanName,
    classId: 'Kelas 5',
    guruId: 'demo-guru-001',
    studentUid: `demo-siswa-5-` + idNum,
    avatarEmoji,
  };
});

console.log(`Generated ${students.length} Kelas 5 student accounts`);
students.forEach(s => console.log(`- ${s.displayName} (${s.username}) [${s.avatarEmoji}]`));
