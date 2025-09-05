import React,{Component} from "react";
class Navbar extends Component {
  render() {
    return (
      <nav className="navbar navbar-dark fixed-top-shadow p-0 left-aligned-text" style={{backgroundColor: "#402a61ff", height: "70px"}}>
        <a className="navbar-brand col-sm-3 col-md-2 mr-0" href="/" style={{color: "white", fontSize: "1.5em"}}>
        <img src="../bank.png" alt="Bank" style={{ maxHeight: "40px", fontSize: "1em"  }} />
        DApp yield staking (decentralized banking)</a>
        <ul className="navbar-nav ml-auto">
            <li>
                <small style={{ color: "white", fontFamily: "monospace", fontStyle: "bold"}}> {this.props.account && this.props.account !== "0x0" ? `Account: ${this.props.account}` : "Not connected"}</small>
            </li>
        </ul>
      </nav>
    );
  }
}

export default Navbar;
