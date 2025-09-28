describe('Pruebas en syncDb', () => {


    test('Debe de retornar 2', () => {
        const { syncDb } = require('../../task/sync-db');
        syncDb();
        const resp = syncDb();
        expect(resp).toBe(2);
    });



});
