import rawAxios from 'axios';

const baseURL = 'http://localhost:3001/api';
const axios = rawAxios.create({ baseURL });

const getPersons = () => {
  return axios.get('/persons').then((res) => res.data);
};
const addPerson = (person) => {
  return axios.post('/persons', person).then((res) => res.data);
};

const deletePerson = (id) => {
  return axios.delete(`/persons/${id}`);
};

const updatePerson = (id, newPerson) => {
  return axios.put(`/persons/${id}`, newPerson).then((res) => res.data);
};
export default { getPersons, addPerson, deletePerson, updatePerson };
