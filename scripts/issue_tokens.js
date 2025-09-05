const DecentralBank= artifacts.require('DecentralBank');
module.exports = async function issueRewards(callback) {
  try {
    const accounts = await web3.eth.getAccounts();
    let decentralBank = await DecentralBank.deployed();
    await decentralBank.issueTokens();
    console.log("Tokens issued successfully");
    callback();
  } catch (error) {
    console.error("Error issuing tokens:", error);
    callback(error);
  }
}