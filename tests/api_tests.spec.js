import { test, expect } from '@playwright/test'


// Post Request 
test('API POST Request', async ({ request }) => {
    const respone = await request.post(
        'https://reqres.in/api/users',
        {
            headers: { 'x-api-key': 'pro_19a2c01ba319deb6d14625a1de03f6b2aa92533468aecf3b6a48ac8361686c4d' },
            data: {
                "name": "Test User",
                "job": "Teacher"
            }
        }
    );
    expect(respone.status()).toBe(201);
    const text = await respone.text();
    expect(text).toContain('Test User');
    console.log(await respone.json());
})
// "id": "388",

// Update Request
test('API Update Request', async ({ request }) => {
    const respone = await request.put(
        'https://reqres.in/api/users/388',
        {
            headers: { 'x-api-key': 'pro_19a2c01ba319deb6d14625a1de03f6b2aa92533468aecf3b6a48ac8361686c4d' },
            data: {
                "name": "Test Ayan",
                "job": "Teacher"
            }
        }
    );
    expect(respone.status()).toBe(200);
    const text = await respone.text();
    expect(text).toContain('Test Ayan');
    console.log(await respone.json());
})


// Get Request
test('API GET Request', async ({ request }) => {
    const respone = await request.get(
        'https://reqres.in/api/users?page=1',
        { headers: { 'x-api-key': 'pro_19a2c01ba319deb6d14625a1de03f6b2aa92533468aecf3b6a48ac8361686c4d' } }
    );
    expect(respone.status()).toBe(200);
    // reqres_3e980c96523e46b9a2357642fb5e98c3
    const text = await respone.text();
    expect(text).toContain('Janet');
    console.log(await respone.json());

});


// Delete Request
test('API DELETE Request', async ({ request }) => {
    const respone = await request.delete(
        'https://reqres.in/api/users/388',
        {
            headers: { 'x-api-key': 'pro_19a2c01ba319deb6d14625a1de03f6b2aa92533468aecf3b6a48ac8361686c4d' },
            data: {
                "name": "Test User",
                "job": "Teacher"
            }
        }
    );
    expect(respone.status()).toBe(204);
})