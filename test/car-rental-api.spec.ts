// tests/car-rental-api.spec.ts
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://api.restful-api.dev/objects';

// @ts-ignore
test('core car rental flow', async ({ request }) => {
    // 1. Create car booking
    const createResponse = await request.post(BASE_URL, {
        data: {
            name: 'Toyota Corolla Rental',
            data: {
                pickupLocation: 'Kyiv',
                rentalDays: 3,
                price: 120
            }
        }
    });

    expect(createResponse.ok()).toBeTruthy();

    const created = await createResponse.json();
    expect(created.id).toBeTruthy();

    const objectId = created.id;

    // 2. Verify booking exists
    const getResponse = await request.get(`${BASE_URL}/${objectId}`);
    expect(getResponse.ok()).toBeTruthy();

    const booking = await getResponse.json();
    expect(booking.name).toBe('Toyota Corolla Rental');
    expect(booking.data.rentalDays).toBe(3);

    // 3. Update booking
    const updateResponse = await request.put(`${BASE_URL}/${objectId}`, {
        data: {
            name: 'Toyota Corolla Rental Updated',
            data: {
                pickupLocation: 'Lviv',
                rentalDays: 5,
                price: 200
            }
        }
    });

    expect(updateResponse.ok()).toBeTruthy();

    const updated = await updateResponse.json();
    expect(updated.data.rentalDays).toBe(5);

    // 4. Delete booking
    const deleteResponse = await request.delete(`${BASE_URL}/${objectId}`);
    expect(deleteResponse.ok()).toBeTruthy();

    // 5. Verify deleted
    const verifyDelete = await request.get(`${BASE_URL}/${objectId}`);
    expect(verifyDelete.status()).toBe(404);
});