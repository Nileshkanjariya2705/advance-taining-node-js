"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRandomUser = createRandomUser;
const faker_1 = require("@faker-js/faker");
function createRandomUser() {
    return {
        userId: faker_1.faker.string.uuid(),
        username: faker_1.faker.internet.username(),
        email: faker_1.faker.internet.email()
    };
}
//# sourceMappingURL=faker.js.map