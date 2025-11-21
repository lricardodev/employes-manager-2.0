export const initialState = (randomId) => ({
  employees: [],
  userGet: null,
  areaGet: [],
  employee: {
    id: randomId,
    empName: "",
    empFirstName: "",
    empLastName: "",
    empSystemAccess: false,
  },
  user: {
    id: randomId,
    usrEmail: "",
    usrName: "",
    usrPassword: "",
    usrAreas: [],
  },
});
