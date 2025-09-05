const Tether = artifacts.require('Tether');
const RWD = artifacts.require('RWD');
const DecentralBank = artifacts.require('DecentralBank');

module.exports = async function (deployer, network, accounts) {
  // Deploy Tether Contract
  await deployer.deploy(Tether);
  const tether = await Tether.deployed();

  // Deploy RWD Contract
  await deployer.deploy(RWD);
  const rwd = await RWD.deployed();

  // Deploy DecentralBank Contract
  await deployer.deploy(DecentralBank, rwd.address, tether.address);
  const decentralBank = await DecentralBank.deployed();

  // Transfer all RWD tokens to DecentralBank for rewards
  await rwd.transfer(decentralBank.address, '1000000000000000000000000');

  // Give 100 test Tether tokens to your account - THIS GIVES YOU THE "BALANCE: 100"
  await tether.transfer(accounts[1], '100000000000000000000'); // 100 tokens
};