import API from './API/Api';

export function getServices() {
    return API.get('/Services');
}

export function getServiceById(id) {
    return API.get(`/Services/${id}`);
}

export function searchServices(title) {
    return API.get('/Services', {
        params: { Title: title }
    });
}

export function createService(service) {
    return API.post('/Services', service);
}

export function updateService(id, service) {
    return API.put(`/Services/${id}`, service);
}

export function deleteService(id) {
    return API.delete(`/Services/${id}`);
}
export function getWorks() {
    return API.get("/Works");
}
export function getTestimonials() {
    return API.get("/Testimonials");
}
export function getBlogs() {
    return API.get("/Blogs");
}