import {fa, faker}  from "@faker-js/faker";


export function createRandomUser(){
    return{
       userId:faker.string.uuid(),
       username:faker.internet.username(),
       email:faker.internet.email()
    }
}