import Cryptr from 'cryptr';
import { logger } from './logger';

const secretFilePath = './secret.txt'


async function encrypt(password: string, secret: string){

    const cryptr = new Cryptr(password);
    const encrypted = cryptr.encrypt(secret)

    await Bun.write(secretFilePath, encrypted);
}

async function decrypt(password: string){
    const cryptr = new Cryptr(password);
    const encrypted = await Bun.file(secretFilePath).text()
    
    try {
        const decrypted = cryptr.decrypt(encrypted)
        return decrypted
    } catch(e) {
        logger.error(e, "Unable to decrypt secret")
    }

}


export const cryptr = {
    encrypt,
    decrypt
}



