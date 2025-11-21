const STORAGE_KEY = 'employees_manager_db';

const initialData = {
  employees: [
    {
      id: "Bg73",
      empName: "Luis Ricardo",
      empFirstName: "cornejo",
      empLastName: "correo",
      empSystemAccess: true,
      empEmployeeNumber: "EMP001",
      empIdentification: "12345678",
      empBirthDate: "1990-05-15",
      empGender: "male",
      empMaritalStatus: "married",
      empEmail: "luis.cornejo@personal.com",
      empPhone: "555-1234",
      empMobile: "555-5678",
      empEmergencyContact: "María Cornejo",
      empEmergencyPhone: "555-9999",
      empAddress: "Av. Principal 123",
      empCity: "Lima",
      empState: "Lima",
      empZipCode: "15001",
      empCountry: "Perú",
      empHireDate: "2020-01-15",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "5000",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "office",
      empPosition: "Desarrollador Senior",
      empArea: "2",
      empManager: "",
      empLevel: "analyst"
    },
    {
      id: "AVqM",
      empName: "victor",
      empFirstName: "hernandez",
      empLastName: "Sandoval",
      empSystemAccess: false,
      empEmployeeNumber: "EMP002",
      empIdentification: "23456789",
      empBirthDate: "1985-08-20",
      empGender: "male",
      empMaritalStatus: "single",
      empEmail: "victor.hernandez@personal.com",
      empPhone: "555-2345",
      empMobile: "555-6789",
      empEmergencyContact: "Carmen Sandoval",
      empEmergencyPhone: "555-8888",
      empAddress: "Jr. Los Olivos 456",
      empCity: "Lima",
      empState: "Lima",
      empZipCode: "15002",
      empCountry: "Perú",
      empHireDate: "2019-03-10",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "3500",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "office",
      empPosition: "Asistente Administrativo",
      empArea: "1",
      empManager: "Zb3F",
      empLevel: "assistant"
    },
    {
      id: "VkUA",
      empName: "marco",
      empFirstName: "Garcia ",
      empLastName: "perez",
      empSystemAccess: true,
      empEmployeeNumber: "EMP003",
      empIdentification: "34567890",
      empBirthDate: "1992-11-30",
      empGender: "male",
      empMaritalStatus: "single",
      empEmail: "marco.garcia@personal.com",
      empPhone: "",
      empMobile: "555-7890",
      empEmergencyContact: "Rosa Pérez",
      empEmergencyPhone: "555-7777",
      empAddress: "Calle Las Flores 789",
      empCity: "Arequipa",
      empState: "Arequipa",
      empZipCode: "04001",
      empCountry: "Perú",
      empHireDate: "2021-06-01",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "4500",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "remote",
      empPosition: "Analista de Sistemas",
      empArea: "2",
      empManager: "Bg73",
      empLevel: "analyst"
    },
    {
      id: "ORqe",
      empName: "Jennyfer",
      empFirstName: "cornejo",
      empLastName: "correo",
      empSystemAccess: true,
      empEmployeeNumber: "EMP004",
      empIdentification: "45678901",
      empBirthDate: "1995-02-14",
      empGender: "female",
      empMaritalStatus: "single",
      empEmail: "jennyfer.cornejo@personal.com",
      empPhone: "555-3456",
      empMobile: "555-8901",
      empEmergencyContact: "Pedro Cornejo",
      empEmergencyPhone: "555-6666",
      empAddress: "Av. San Martín 321",
      empCity: "Trujillo",
      empState: "La Libertad",
      empZipCode: "13001",
      empCountry: "Perú",
      empHireDate: "2022-02-15",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "4200",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "hybrid",
      empPosition: "Ejecutiva de Ventas",
      empArea: "3",
      empManager: "",
      empLevel: "analyst"
    },
    {
      id: "Xy9K",
      empName: "Carlos Alberto",
      empFirstName: "Rodriguez",
      empLastName: "Martinez",
      empSystemAccess: true,
      empEmployeeNumber: "EMP005",
      empIdentification: "56789012",
      empBirthDate: "1988-07-22",
      empGender: "male",
      empMaritalStatus: "married",
      empEmail: "carlos.rodriguez@personal.com",
      empPhone: "555-4567",
      empMobile: "555-9012",
      empEmergencyContact: "Sofía Martínez",
      empEmergencyPhone: "555-5555",
      empAddress: "Jr. Unión 654",
      empCity: "Lima",
      empState: "Lima",
      empZipCode: "15003",
      empCountry: "Perú",
      empHireDate: "2018-09-01",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "6500",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "office",
      empPosition: "Gerente de Recursos Humanos",
      empArea: "1",
      empManager: "",
      empLevel: "manager"
    },
    {
      id: "Pm2N",
      empName: "Ana Sofia",
      empFirstName: "Lopez",
      empLastName: "Gonzalez",
      empSystemAccess: true,
      empEmployeeNumber: "EMP006",
      empIdentification: "67890123",
      empBirthDate: "1993-04-10",
      empGender: "female",
      empMaritalStatus: "married",
      empEmail: "ana.lopez@personal.com",
      empPhone: "",
      empMobile: "555-0123",
      empEmergencyContact: "Juan González",
      empEmergencyPhone: "555-4444",
      empAddress: "Av. Brasil 987",
      empCity: "Lima",
      empState: "Lima",
      empZipCode: "15004",
      empCountry: "Perú",
      empHireDate: "2020-11-20",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "4800",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "hybrid",
      empPosition: "Diseñadora UX/UI",
      empArea: "4",
      empManager: "",
      empLevel: "analyst"
    },
    {
      id: "Qr5T",
      empName: "Roberto",
      empFirstName: "Sanchez",
      empLastName: "Fernandez",
      empSystemAccess: false,
      empEmployeeNumber: "EMP007",
      empIdentification: "78901234",
      empBirthDate: "1987-12-05",
      empGender: "male",
      empMaritalStatus: "divorced",
      empEmail: "roberto.sanchez@personal.com",
      empPhone: "555-5678",
      empMobile: "555-1234",
      empEmergencyContact: "Lucía Fernández",
      empEmergencyPhone: "555-3333",
      empAddress: "Calle Real 147",
      empCity: "Cusco",
      empState: "Cusco",
      empZipCode: "08001",
      empCountry: "Perú",
      empHireDate: "2017-05-15",
      empEndDate: "",
      empStatus: "inactive",
      empContractType: "temporary",
      empSalary: "3000",
      empCurrency: "USD",
      empWorkSchedule: "part-time",
      empWorkLocation: "office",
      empPosition: "Asistente de Operaciones",
      empArea: "6",
      empManager: "",
      empLevel: "assistant"
    },
    {
      id: "Wv8H",
      empName: "Maria Elena",
      empFirstName: "Torres",
      empLastName: "Ramirez",
      empSystemAccess: true,
      empEmployeeNumber: "EMP008",
      empIdentification: "89012345",
      empBirthDate: "1991-09-18",
      empGender: "female",
      empMaritalStatus: "married",
      empEmail: "maria.torres@personal.com",
      empPhone: "555-6789",
      empMobile: "555-2345",
      empEmergencyContact: "Carlos Ramírez",
      empEmergencyPhone: "555-2222",
      empAddress: "Av. Javier Prado 2580",
      empCity: "Lima",
      empState: "Lima",
      empZipCode: "15005",
      empCountry: "Perú",
      empHireDate: "2019-08-10",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "5500",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "office",
      empPosition: "Coordinadora de Marketing",
      empArea: "4",
      empManager: "",
      empLevel: "coordinator"
    },
    {
      id: "Zb3F",
      empName: "Jose Antonio",
      empFirstName: "Morales",
      empLastName: "Diaz",
      empSystemAccess: true,
      empEmployeeNumber: "EMP009",
      empIdentification: "90123456",
      empBirthDate: "1983-03-25",
      empGender: "male",
      empMaritalStatus: "married",
      empEmail: "jose.morales@personal.com",
      empPhone: "555-7890",
      empMobile: "555-3456",
      empEmergencyContact: "Patricia Díaz",
      empEmergencyPhone: "555-1111",
      empAddress: "Jr. Ayacucho 369",
      empCity: "Lima",
      empState: "Lima",
      empZipCode: "15006",
      empCountry: "Perú",
      empHireDate: "2016-01-20",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "7000",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "office",
      empPosition: "Gerente de Administración",
      empArea: "1",
      empManager: "",
      empLevel: "manager"
    },
    {
      id: "Cd7J",
      empName: "Patricia",
      empFirstName: "Vargas",
      empLastName: "Castro",
      empSystemAccess: false,
      empEmployeeNumber: "EMP010",
      empIdentification: "01234567",
      empBirthDate: "1994-06-08",
      empGender: "female",
      empMaritalStatus: "single",
      empEmail: "patricia.vargas@personal.com",
      empPhone: "",
      empMobile: "555-4567",
      empEmergencyContact: "Roberto Castro",
      empEmergencyPhone: "555-0000",
      empAddress: "Av. Larco 741",
      empCity: "Lima",
      empState: "Lima",
      empZipCode: "15007",
      empCountry: "Perú",
      empHireDate: "2023-03-01",
      empStatus: "active",
      empContractType: "temporary",
      empSalary: "3200",
      empCurrency: "USD",
      empWorkSchedule: "part-time",
      empWorkLocation: "remote",
      empPosition: "Asistente de Finanzas",
      empArea: "5",
      empManager: "",
      empLevel: "assistant"
    },
    {
      id: "Ef1L",
      empName: "Fernando",
      empFirstName: "Jimenez",
      empLastName: "Ruiz",
      empSystemAccess: true,
      empEmployeeNumber: "EMP011",
      empIdentification: "12345098",
      empBirthDate: "1989-10-12",
      empGender: "male",
      empMaritalStatus: "single",
      empEmail: "fernando.jimenez@personal.com",
      empPhone: "555-8901",
      empMobile: "555-5678",
      empEmergencyContact: "Carmen Ruiz",
      empEmergencyPhone: "555-9999",
      empAddress: "Calle Los Pinos 852",
      empCity: "Chiclayo",
      empState: "Lambayeque",
      empZipCode: "14001",
      empCountry: "Perú",
      empHireDate: "2021-04-05",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "5200",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "hybrid",
      empPosition: "Contador Senior",
      empArea: "5",
      empManager: "",
      empLevel: "analyst"
    },
    {
      id: "Gh4M",
      empName: "Laura",
      empFirstName: "Mendoza",
      empLastName: "Ortega",
      empSystemAccess: true,
      empEmployeeNumber: "EMP012",
      empIdentification: "23450987",
      empBirthDate: "1996-01-28",
      empGender: "female",
      empMaritalStatus: "single",
      empEmail: "laura.mendoza@personal.com",
      empPhone: "",
      empMobile: "555-6789",
      empEmergencyContact: "Miguel Ortega",
      empEmergencyPhone: "555-8888",
      empAddress: "Av. Arequipa 1596",
      empCity: "Lima",
      empState: "Lima",
      empZipCode: "15008",
      empCountry: "Perú",
      empHireDate: "2022-07-15",
      empStatus: "active",
      empContractType: "indefinite",
      empSalary: "4000",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "office",
      empPosition: "Analista de Ventas",
      empArea: "3",
      empManager: "",
      empLevel: "analyst"
    }
  ],
  users: [
    {
      id: "Bg73",
      usrEmail: "luis@gmail.com",
      usrName: "Luis Usuario",
      usrPassword: "dsvfsv",
      usrAreas: ["1", "3"]
    },
    {
      id: "AVqM",
      usrEmail: "",
      usrName: "",
      usrPassword: "",
      usrAreas: []
    },
    {
      id: "VkUA",
      usrEmail: "correo2@gmail.com",
      usrName: "usuario2",
      usrPassword: "jtyjujuk",
      usrAreas: []
    },
    {
      id: "ORqe",
      usrEmail: "jenny@gmail.com",
      usrName: "JennyUser",
      usrPassword: "rthytjhyj",
      usrAreas: ["3"]
    },
    {
      id: "Xy9K",
      usrEmail: "carlos.rodriguez@empresa.com",
      usrName: "carlos.rodriguez",
      usrPassword: "pass1234",
      usrAreas: ["1", "2", "4"]
    },
    {
      id: "Pm2N",
      usrEmail: "ana.lopez@empresa.com",
      usrName: "ana.lopez",
      usrPassword: "securePass",
      usrAreas: ["2", "3"]
    },
    {
      id: "Qr5T",
      usrEmail: "",
      usrName: "",
      usrPassword: "",
      usrAreas: []
    },
    {
      id: "Wv8H",
      usrEmail: "maria.torres@empresa.com",
      usrName: "maria.torres",
      usrPassword: "mypass2024",
      usrAreas: ["1", "3", "4", "5"]
    },
    {
      id: "Zb3F",
      usrEmail: "jose.morales@empresa.com",
      usrName: "jose.morales",
      usrPassword: "admin123",
      usrAreas: ["1", "2"]
    },
    {
      id: "Cd7J",
      usrEmail: "",
      usrName: "",
      usrPassword: "",
      usrAreas: []
    },
    {
      id: "Ef1L",
      usrEmail: "fernando.jimenez@empresa.com",
      usrName: "fernando.jimenez",
      usrPassword: "fpass2024",
      usrAreas: ["4", "5"]
    },
    {
      id: "Gh4M",
      usrEmail: "laura.mendoza@empresa.com",
      usrName: "laura.mendoza",
      usrPassword: "lpass123",
      usrAreas: ["2", "3", "5"]
    }
  ],
  areas: [
    { id: "1", joaName: "Recursos Humanos", joaAbbreviation: "RRHH" },
    { id: "2", joaName: "Tecnología", joaAbbreviation: "IT" },
    { id: "3", joaName: "Ventas", joaAbbreviation: "VTS" },
    { id: "4", joaName: "Marketing", joaAbbreviation: "MKT" },
    { id: "5", joaName: "Finanzas", joaAbbreviation: "FIN" },
    { id: "6", joaName: "Operaciones", joaAbbreviation: "OPS" },
    { id: "7", joaName: "Atención al Cliente", joaAbbreviation: "ATC" },
    { id: "8", joaName: "Logística", joaAbbreviation: "LOG" }
  ]
};

const initializeData = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
  }
};

const getData = () => {
  initializeData();
  const data = localStorage.getItem(STORAGE_KEY);
  return JSON.parse(data);
};

const saveData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // GET /resource
  get: async (url) => {
    await delay();
    const data = getData();
    const resource = url.split('/')[1]; // employees, users, areas
    
    if (url.includes('/')) {
      const parts = url.split('/');
      if (parts.length === 3) {
        // GET /resource/:id
        const id = parts[2];
        const item = data[resource]?.find(item => item.id === id);
        if (!item) {
          throw new Error(`Resource with id ${id} not found`);
        }
        return { data: item };
      }
    }
    
    // GET /resource (all)
    return { data: data[resource] || [] };
  },

  // POST /resource
  post: async (url, body) => {
    await delay();
    const data = getData();
    const resource = url.split('/')[1];
    
    if (!data[resource]) {
      data[resource] = [];
    }
    
    const newItem = { ...body };
    if (!newItem.id) {
      newItem.id = Date.now().toString();
    }
    
    data[resource].push(newItem);
    saveData(data);
    
    return { data: newItem };
  },

  // PUT /resource/:id
  put: async (url, body) => {
    await delay();
    const data = getData();
    const parts = url.split('/');
    const resource = parts[1];
    const id = parts[2];
    
    if (resource === 'areas' && Array.isArray(body)) {
      const userIndex = data.users.findIndex(user => user.id === id);
      if (userIndex !== -1) {
        data.users[userIndex].usrAreas = body.map(area => area.id || area);
        saveData(data);
        return { data: data.users[userIndex] };
      } else {
        throw new Error(`User with id ${id} not found`);
      }
    }
    
    if (!data[resource]) {
      throw new Error(`Resource ${resource} not found`);
    }
    
    const index = data[resource].findIndex(item => item.id === id);
    if (index === -1) {
      throw new Error(`Resource with id ${id} not found`);
    }
    
    data[resource][index] = { ...data[resource][index], ...body };
    saveData(data);
    return { data: data[resource][index] };
  },

  // DELETE /resource/:id
  delete: async (url) => {
    await delay();
    const data = getData();
    const parts = url.split('/');
    const resource = parts[1];
    const id = parts[2];
    
    if (!data[resource]) {
      throw new Error(`Resource ${resource} not found`);
    }
    
    const index = data[resource].findIndex(item => item.id === id);
    if (index === -1) {
      throw new Error(`Resource with id ${id} not found`);
    }
    
    data[resource].splice(index, 1);
    saveData(data);
    
    return { data: {} };
  }
};

export const resetMockData = () => {
  localStorage.removeItem(STORAGE_KEY);
  initializeData();
};
initializeData();