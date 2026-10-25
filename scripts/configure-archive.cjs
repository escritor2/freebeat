const crypto=require('node:crypto');
function hidden(prompt) {
  if(!process.stdin.isTTY)throw Error('Execute este comando em um terminal interativo.');
  return new Promise((resolve,reject)=>{
    process.stdout.write(prompt);let text='';process.stdin.setRawMode(true);process.stdin.resume();process.stdin.setEncoding('utf8');
    function done(){process.stdin.removeListener('data',read);process.stdin.setRawMode(false);process.stdin.pause();process.stdout.write('\n');}
    function read(chunk){for(const char of chunk){if(char==='\u0003'){done();reject(Error('Cancelado.'));return;}if(char==='\r'||char==='\n'){done();resolve(text);return;}if(char==='\u007f'||char==='\b'){text=[...text].slice(0,-1).join('');continue;}if(char>=' '&&Buffer.byteLength(text+char)<=256)text+=char;}}
    process.stdin.on('data',read);
  });
}
(async()=>{
  const password=await hidden('Senha compartilhada (mínimo 10 caracteres, sem eco): ');
  if([...password].length<10)throw Error('A senha deve ter pelo menos 10 caracteres.');
  if(password!==await hidden('Confirme a senha: '))throw Error('As senhas não conferem.');
  const salt=crypto.randomBytes(16).toString('hex');
  const key=crypto.scryptSync(password,salt,64).toString('hex');
  console.log('\nConfigure os valores abaixo como variáveis privadas do servidor, nunca EXPO_PUBLIC e nunca em um commit:');
  console.log(`ARCHIVE_PASSWORD_HASH=scrypt$${salt}$${key}`);
  console.log(`ARCHIVE_SESSION_SECRET=${crypto.randomBytes(32).toString('hex')}`);
  console.log(`ARCHIVE_ORIGIN_TOKEN=${crypto.randomBytes(32).toString('hex')}`);
  console.log('ARCHIVE_REVISION=1');
})().catch(e=>{console.error(e.message);process.exitCode=1});
