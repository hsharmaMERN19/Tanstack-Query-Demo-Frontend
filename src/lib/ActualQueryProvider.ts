import axios from "axios";

export const userURL: string = "http://localhost:5664/api";
export const otherURL: string = "http://localhost:5666/api";
export const eligibilityURL: string = "http://localhost:5665/api";
// export const userURL: string = "https://qa.user.abstrakthealth.com/api";
// export const otherURL: string = "https://qa.other.abstrakthealth.com/api";
// export const eligibilityURL: string = "https://qa.eligibilty.abstrakthealth.com/api";


export async function Login({ email, password }: { email: string, password: string }) {
    const response = await axios.post(`${userURL}/auth/`, { email, password });
    return response.data.data;
}

export async function GetUserProfile(token: string) {
    const response = await axios.get(`${userURL}/user/profile`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function UpdateUserProfile(form: any, token: string) {
    const response = await axios.put(`${userURL}/user/self`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function ChangeUserPassword(form: any, token: string) {
    const response = await axios.put(`${userURL}/user/update-password`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function PracticeList(token: string) {
    const response = await axios.get(`${otherURL}/practice`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function PracticeFilteredList(token: string) {
    const response = await axios.get(`${otherURL}/practice/filtered`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function UserPracticeList(token: string) {
    const response = await axios.get(`${otherURL}/practice/user-filtered`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function CreatePractice(form: any, token: string) {
    const response = await axios.post(`${otherURL}/practice`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function GetPracticeDetail(id: string, token: string) {
    const response = await axios.get(`${otherURL}/practice/${id}`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function UpdatePractice(form: any, token: string) {
    const response = await axios.put(`${otherURL}/practice`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function TogglePractice(id: string, token: string) {
    const response = await axios.put(`${otherURL}/practice/status`, { id: id }, { headers: { Authorization: token } });
    return response.data.data;
}

// User Management APIs
export async function UserList(token: string) {
    const response = await axios.get(`${userURL}/user`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function CreateUser(form: any, token: string) {
    const response = await axios.post(`${userURL}/user`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function GetUserDetails(id: string, token: string) {
    const response = await axios.get(`${userURL}/user/${id}`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function UpdateUser(form: any, token: string) {
    const response = await axios.put(`${userURL}/user`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function ToggleUserStatus(id: string, token: string) {
    const response = await axios.put(`${userURL}/user/status`, { id }, { headers: { Authorization: token } });
    return response.data.data;
}

// Payer APIs
export async function GetPayerList(token: string) {
    const response = await axios.get(`${otherURL}/payer`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function GetPayerDetail(id: string, token: string) {
    const response = await axios.get(`${otherURL}/payer/${id}`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function CreatePayer(form: any, token: string) {
    const response = await axios.post(`${otherURL}/payer`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function UpdatePayer(form: any, token: string) {
    const response = await axios.put(`${otherURL}/payer`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function TogglePayerStatus(id: string, token: string) {
    const response = await axios.put(`${otherURL}/payer/status`, { id }, { headers: { Authorization: token } });
    return response.data.data;
}

// Provider APIs
export async function GetProviderList(token: string) {
    const response = await axios.get(`${otherURL}/provider`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function GetProviderFilteredList(id: string, token: string) {
    const response = await axios.get(`${otherURL}/provider/filtered`, { params: { id: id }, headers: { Authorization: token } });
    return response.data.data;
}

export async function GetProviderDetail(id: string, token: string) {
    const response = await axios.get(`${otherURL}/provider/${id}`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function CreateProvider(form: any, token: string) {
    const response = await axios.post(`${otherURL}/provider`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function UpdateProvider(form: any, token: string) {
    const response = await axios.put(`${otherURL}/provider`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function ToggleProviderStatus(id: string, token: string) {
    const response = await axios.put(`${otherURL}/provider/status`, { id }, { headers: { Authorization: token } });
    return response.data.data;
}

export async function GetAuditLogs(token: string) {
    const response = await axios.get(`${otherURL}/audit`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function GetIndividualLogs(id: string, token: string) {
    const response = await axios.get(`${otherURL}/audit/user`, { params: { id: id }, headers: { Authorization: token } });
    return response.data.data;
}

export async function AdminList(token: string) {
    const response = await axios.get(`${userURL}/admin`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function CreateAdmin(form: any, token: string) {
    const response = await axios.post(`${userURL}/admin`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function GetAdminDetails(id: string, token: string) {
    const response = await axios.get(`${userURL}/admin/${id}`, { headers: { Authorization: token } });
    return response.data.data;
}

export async function UpdateAdmin(form: any, token: string) {
    const response = await axios.put(`${userURL}/admin`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function ToggleAdminStatus(id: string, token: string) {
    const response = await axios.put(`${userURL}/admin/status`, { id }, { headers: { Authorization: token } });
    return response.data.data;
}

export async function ChangeAdminPassword(form: any, token: string) {
    const response = await axios.put(`${userURL}/admin/update-password`, form, { headers: { Authorization: token } });
    return response.data.data;
}

export async function ChangeOtherAdminPassword(form: any, token: string) {
    const response = await axios.put(`${userURL}/admin/update-password-other`, form, { headers: { Authorization: token } });
    return response.data.data;
}
