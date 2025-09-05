import React, { Component } from "react";
import tether from './tether.png';
import Web3 from "web3";
import Airdrop from "./Airdrop.js";
class Main extends Component {
  render() {
    console.log(this.props.stakingBalance);
    return (
        <div  id="content" className="mt-3" style={{marginLeft: "20%", marginRight: "20%"}}>
          <table className="table text-muted text-center">
                <thead>
                <tr style={{ color: "#ccf5f877" }}>
                  <th>Staking Balance</th>
                  <th>Reward Balance</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ color: "#ccf5f877" }}>
                  <td>{Web3.utils.fromWei(String(this.props.stakingBalance || "0"), 'ether')} USDT</td>
                  <td>{Web3.utils.fromWei(String(this.props.rwdBalance || "0"), 'ether')} RWD</td>
                </tr>
              </tbody>
            </table>
            <div className=" card mb-2" style={{ opacity: ".9"}}>
              <form 
              onSubmit={(event) => {
                event.preventDefault();
                let amount
                amount = this.input.value.toString();
                amount = Web3.utils.toWei(amount, 'ether');
                this.props.stakeTokens(amount);
              }}
              className="mb-3">
                 <div style={{borderSpacing: "0 1em"}}>
                    <label className="float-start" style={{ marginLeft: '15px'}}> <b>Stake Tokens</b></label>
                     <span className="float-end" style={{ marginRight: '8px'}}> 
                      Balance: {Web3.utils.fromWei(this.props.tetherBalance, 'ether')}
                      </span>
                     <div className="input-group mb-4">
                        <input 
                        ref={(input) => { this.input = input }}
                        type="text" className="form-control" placeholder="0.00" required style={{ maxWidth: "100px"}} />
                     <div className="input-group-append"> 
                      <div className="input-group-text">
                        <img src={tether} height='32' alt="tether"/>
                        &nbsp;&nbsp;&nbsp; USDT
                      </div>
                      </div>
                     </div>
                  </div>
                <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ backgroundColor: "#5579bdff",  border: "none", width: "100%", marginTop: "10px"}}>DEPOSIT </button>

              </form>
              <button
              type="submit"
              onClick={(event) => {
                event.preventDefault(
                  this.props.unstakingTokens()
                );
              }}
              className="btn btn-primary btn-lg btn-block" style={{ backgroundColor: "#5579bdff", border: "none", marginTop: "10px" }}>WITHDRAW</button>
              <div className="card-body text-center" style={{ color: "blue" }}>
                AIRDROP <Airdrop stakingBalance={this.props.stakingBalance}/>
              </div>
            </div>
          </div>
    );
  }
}

export default Main;
