import React, { Component } from "react";
import "./App.css";
import Navbar from "./navbar";
import Web3 from "web3";
import tether from "../truffle_abis/Tether.json";
import RWD from "../truffle_abis/RWD.json";
import DecentralBank from "../truffle_abis/DecentralBank.json";
import Main from "./Main";
import ParticlesSettings from "./ParticleSettings";

class App extends Component {
  state = {
    accountNumber: "0x0",
    tether: null,
    rwd: null,
    decentralBank: null,
    tetherBalance: "0",
    rwdBalance: "0",
    stakingBalance: "0",
    loading: true,
  };
  async componentDidMount() {
  try {
    if (!window.ethereum) throw new Error("No Ethereum provider found");
    const provider = window.ethereum;
    window.web3 = new Web3(provider);
    await provider.request({ method: "eth_requestAccounts" });

    await this.loadBlockchainData();  
  } catch (e) {
    console.error(e);
  } finally {
    this.setState({ loading: false });
  }
}


  async connectWallet() {
    if (!window.ethereum) throw new Error("No Ethereum provider found");
    const provider = window.ethereum;
    window.web3 = new Web3(provider);
    const accounts = await provider.request({ method: "eth_requestAccounts" });
    this.setState({ accountNumber: accounts[0] });
    await this.loadBlockchainData();
  }
async loadBlockchainData() {
  const web3 = window.web3;

  // 1) get the active account once, use the local var (don't read state yet)
  const accounts = await web3.eth.getAccounts();
  const account = accounts[0];
  this.setState({ accountNumber: account });

  // 2) get current network
  const networkId = await web3.eth.net.getId();

  // 3) Tether
  const tetherData = tether.networks[networkId];
  if (tetherData) {
    const tetherContract = new web3.eth.Contract(tether.abi, tetherData.address);
    const tetherBalance = await tetherContract.methods.balanceOf(account).call();
    this.setState({
      tether: tetherContract,
      tetherBalance: tetherBalance.toString(),
    });
  } else {
    console.error("Tether not deployed on this network");
  }

  // 4) RWD
  const rwdData = RWD.networks[networkId];
  if (rwdData) {
    const rwdContract = new web3.eth.Contract(RWD.abi, rwdData.address);
    const rwdBalance = await rwdContract.methods.balanceOf(account).call();
    this.setState({
      rwd: rwdContract,
      rwdBalance: rwdBalance.toString(),
    });
  } else {
    console.error("RWD not deployed on this network");
  }

  // 5) DecentralBank
  const bankData = DecentralBank.networks[networkId];
  if (bankData) {
    const bankContract = new web3.eth.Contract(DecentralBank.abi, bankData.address);
    const stakingBalance = await bankContract.methods.stakingBalance(account).call();
    this.setState({
      decentralBank: bankContract,
      stakingBalance: stakingBalance.toString(),
    });
  } else {
    console.error("DecentralBank not deployed on this network");
  }

  this.setState({ loading: false });
}

stakeTokens = (amount) => {
  // Add these checks before proceeding
  if (!this.state.tether || !this.state.decentralBank) {
    console.error("Contracts are not loaded yet.");
    return;
  }

  this.setState({ loading: true });
  this.state.tether.methods
    .approve(this.state.decentralBank._address, amount)
    .send({ from: this.state.accountNumber })
    .on("transactionHash", (hash) => {
      this.state.decentralBank.methods
        .depositTokens(amount)
        .send({ from: this.state.accountNumber })
        .on("transactionHash", (hash) => {
          this.setState({ loading: false });
          // Reload balances after staking
          this.loadBlockchainData();
        });
    })
    // Add error handling for the transaction
    .on("error", (error) => {
      console.error(error);
      this.setState({ loading: false });
    });
};

unstakingTokens = () => {
  // Add this check
  if (!this.state.decentralBank) {
    console.error("Bank contract is not loaded yet.");
    return;
  }

  this.setState({ loading: true });
  this.state.decentralBank.methods
    .unstakeTokens()
    .send({ from: this.state.accountNumber })
    .on("transactionHash", (hash) => {
      this.setState({ loading: false });
      // Reload balances after unstaking
      this.loadBlockchainData();
    })
    // Add error handling
    .on("error", (error) => {
      console.error(error);
      this.setState({ loading: false });
    });
};
  render() {
    const { accountNumber, loading } = this.state;
    return (
      <div className="App" style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
          <ParticlesSettings />
        </div>
        <Navbar account={accountNumber} />
        <div className="container mt-5">
          <main className="mx-auto" style={{ maxWidth: 700, minHeight: "100vh" }}>
            {loading ? (
              <p id="loader" className="text-center text-muted my-4">
                Loading...
              </p>
            ) : (
              <Main
                tetherBalance={this.state.tetherBalance}
                rwdBalance={this.state.rwdBalance}
                stakingBalance={this.state.stakingBalance}
                stakeTokens={this.stakeTokens}
                unstakingTokens={this.unstakingTokens}
              />
            )}
          </main>
        </div>
      </div>
    );
  }
}
export default App;
