// console.log(await Bun.stdin.text())


const LEVELS = {
    default: 'USERLVL',
    60: 'FATAL',
    50: 'ERROR',
    40: 'WARN',
    30: 'INFO',
    20: 'DEBUG',
    10: 'TRACE'
  }

type BaseLog = {
    level: 10|20|30|40|50|60|"default",
    time: number,
    pid: number,
    hostname: string,
    msg: string
}

type JSONLog = BaseLog & {
    [key: string]: any
}

for await (const chunk of Bun.stdin.stream()) {
    const chunkText = Buffer.from(chunk).toString();

    for(const line of chunkText.split(/\r?\n|\r|\n/g)){

        try {
            const json: JSONLog = JSON.parse(line);

            const date = new Date(json.time).toISOString()
            
            console.log(`${date} \x1b[36m ${LEVELS[json.level]}\x1b[0m\t${json.msg ? json.msg : ''} ${json.err ? JSON.stringify(json.err): ''}`)
            
        } catch(e) {
            // console.error(e)
            console.log(line)
        }
    }
}