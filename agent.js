const StellarSdk = require('@stellar/stellar-sdk');
const fs = require('fs');
const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org',{timeout:120000});
async function fund(pub){ const r=await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(pub)}`); if(!r.ok) throw new Error('friendbot '+r.status); return r.json(); }
async function pay(fromKp,toPub,amount,memo){
  const acct=await server.loadAccount(fromKp.publicKey());
  const tx=new StellarSdk.TransactionBuilder(acct,{fee:StellarSdk.BASE_FEE,networkPassphrase:StellarSdk.Networks.TESTNET})
    .addOperation(StellarSdk.Operation.payment({destination:toPub,asset:StellarSdk.Asset.native(),amount:String(amount)}))
    .addMemo(StellarSdk.Memo.text(memo)).setTimeout(60).build();
  tx.sign(fromKp); return server.submitTransaction(tx);
}
async function main(){
  const merchant=StellarSdk.Keypair.random(), customer=StellarSdk.Keypair.random(), creator=StellarSdk.Keypair.random();
  console.log('Funding testnet accounts...');
  await Promise.all([fund(merchant.publicKey()),fund(customer.publicKey()),fund(creator.publicKey())]);
  const invoice={id:'SD-2026-001',item:'AI video pilot',totalXLM:10,merchantShare:9,creatorShare:1};
  console.log('Invoice',invoice);
  const p1=await pay(customer,merchant.publicKey(),invoice.merchantShare,invoice.id+' merchant');
  const p2=await pay(customer,creator.publicKey(),invoice.creatorShare,invoice.id+' creator');
  const proof={network:'Stellar testnet',invoice,merchant:merchant.publicKey(),customer:customer.publicKey(),creator:creator.publicKey(),
    transactions:[{hash:p1.hash,ledger:p1.ledger,amount:invoice.merchantShare,to:'merchant'},{hash:p2.hash,ledger:p2.ledger,amount:invoice.creatorShare,to:'creator'}],
    explorer:p1._links.transaction.href,createdAt:new Date().toISOString()};
  fs.writeFileSync('proof.json',JSON.stringify(proof,null,2));
  console.log(JSON.stringify(proof,null,2));
}
main().catch(e=>{console.error(e.response?.data||e);process.exit(1)});
