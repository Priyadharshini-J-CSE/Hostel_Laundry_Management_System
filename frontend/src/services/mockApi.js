// Mock data storage
let mockData = {
  users: [
    { id: '1', username: 'student1', password: 'password', email: 'student1@example.com', role: 'STUDENT' },
    { id: '2', username: 'student2', password: 'password', email: 'student2@example.com', role: 'STUDENT' },
    { id: '3', username: 'dhobi1', password: 'password', email: 'dhobi1@example.com', role: 'DHOBI' }
  ],
  stones: [
    { _id: '1', stoneNumber: 'S1', available: true },
    { _id: '2', stoneNumber: 'S2', available: true },
    { _id: '3', stoneNumber: 'S3', available: false, bookedBy: '1' },
    { _id: '4', stoneNumber: 'S4', available: true },
    { _id: '5', stoneNumber: 'S5', available: true },
    { _id: '6', stoneNumber: 'S6', available: true }
  ],
  machines: [
    { _id: '1', machineNumber: 'M1', available: true },
    { _id: '2', machineNumber: 'M2', available: false, bookedBy: '1' },
    { _id: '3', machineNumber: 'M3', available: true },
    { _id: '4', machineNumber: 'M4', available: true }
  ],
  laundryRequests: [
    { _id: '1', studentId: '1', studentName: 'student1', description: 'Wash 5 shirts', status: 'PENDING', createdAt: new Date() },
    { _id: '2', studentId: '1', studentName: 'student1', description: 'Iron pants', status: 'ACCEPTED', currentStage: 'WASHING', createdAt: new Date() }
  ],
  lostItems: [
    { _id: '1', reportedBy: { _id: '1', username: 'student1' }, itemDescription: 'Blue shirt', type: 'DHOBI', status: 'REPORTED', createdAt: new Date() }
  ],
  notifications: [
    { _id: '1', userId: '1', message: 'Your laundry request has been accepted', read: false, createdAt: new Date() }
  ]
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const login = async (data) => {
  await delay(300);
  const user = mockData.users.find(u => u.username === data.username && u.password === data.password);
  if (!user) throw new Error('Invalid credentials');
  return { data: { token: 'mock-token', user: { id: user.id, username: user.username, role: user.role } } };
};

export const register = async (data) => {
  await delay(300);
  const newUser = { id: String(mockData.users.length + 1), ...data };
  mockData.users.push(newUser);
  return { data: { message: 'User registered successfully' } };
};

export const getStones = async () => {
  await delay(200);
  return { data: mockData.stones };
};

export const bookStone = async (id) => {
  await delay(200);
  const stone = mockData.stones.find(s => s._id === id);
  if (stone) {
    stone.available = false;
    stone.bookedBy = localStorage.getItem('userId');
  }
  return { data: stone };
};

export const getMachines = async () => {
  await delay(200);
  return { data: mockData.machines };
};

export const bookMachine = async (id) => {
  await delay(200);
  const machine = mockData.machines.find(m => m._id === id);
  if (machine) {
    machine.available = false;
    machine.bookedBy = localStorage.getItem('userId');
  }
  return { data: machine };
};

export const createLaundryRequest = async (data) => {
  await delay(200);
  const newRequest = {
    _id: String(mockData.laundryRequests.length + 1),
    studentId: localStorage.getItem('userId'),
    studentName: localStorage.getItem('username'),
    ...data,
    status: 'PENDING',
    createdAt: new Date()
  };
  mockData.laundryRequests.push(newRequest);
  return { data: newRequest };
};

export const getLaundryRequests = async () => {
  await delay(200);
  const userId = localStorage.getItem('userId');
  return { data: mockData.laundryRequests.filter(r => r.studentId === userId) };
};

export const reportLostItem = async (data) => {
  await delay(200);
  const newItem = {
    _id: String(mockData.lostItems.length + 1),
    reportedBy: { _id: localStorage.getItem('userId'), username: localStorage.getItem('username') },
    ...data,
    status: 'REPORTED',
    createdAt: new Date()
  };
  mockData.lostItems.push(newItem);
  return { data: newItem };
};

export const getNotifications = async () => {
  await delay(200);
  const userId = localStorage.getItem('userId');
  return { data: mockData.notifications.filter(n => n.userId === userId) };
};

export const getDhobiLaundryRequests = async () => {
  await delay(200);
  return { data: mockData.laundryRequests };
};

export const updateLaundryStatus = async (id, data) => {
  await delay(200);
  const request = mockData.laundryRequests.find(r => r._id === id);
  if (request) {
    Object.assign(request, data);
  }
  return { data: request };
};

export const getDhobiLostItems = async () => {
  await delay(200);
  return { data: mockData.lostItems };
};

export const respondToLostItem = async (id, data) => {
  await delay(200);
  const item = mockData.lostItems.find(i => i._id === id);
  if (item) {
    Object.assign(item, data);
  }
  return { data: item };
};
