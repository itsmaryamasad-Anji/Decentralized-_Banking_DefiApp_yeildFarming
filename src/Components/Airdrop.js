import React, {Component} from 'react'
class Airdrop extends Component {
    //creating this for a timer which counts down 
    //only initializes when the user stakes 50 tokens or more
    //timer functnality, startTimer, Countdown, state, 
    //first we will build a constructor which will have the state and every necessary thing
    constructor() {
        super();
        this.state = {time:{}, seconds: 20}
        this.timer = 0;
        this.startTime = this.startTime.bind(this);
        this.countDown = this.countDown.bind(this);
    
    }
    countDown(){
        //countdown one second at a time
        let seconds = this.state.seconds -1
        this.setState({
            time: this.secondsToTime(seconds),
            seconds: seconds,
        })
        // stop the timer when it reaches zero
        if (seconds === 0){
            clearInterval(this.timer)
        }
    }

    startTime(){
        if (this.timer === 0 && this.state.seconds > 0){
            this.timer = setInterval(this.countDown, 1000)
        }
    }
    airdropReleaseTokens(){
        let StakingB = this.props.stakingBalance
        if (StakingB >= 50000000000000000000){
            this.startTime()
        }
    }
    secondsToTime(secs){
        let hours, seconds, minutes
        hours= Math.floor(secs/(60*60))
        let divisor_for_minutes = secs % (60*60)
        minutes = Math.floor(divisor_for_minutes / 60)
        let divisor_for_seconds = divisor_for_minutes % 60
        seconds = Math.ceil(divisor_for_seconds)
        let obj = {
            "h": hours,
            "m": minutes,
            "s": seconds
        };
        return obj;
    }
    componentDidMount() {
        let timeLeftVar = this.secondsToTime(this.state.seconds);
        this.setState({time: timeLeftVar});
    }

render() {
    this.airdropReleaseTokens()
  return (
    <div style={{color: 'black'}}>
        {this.state.time.m} : {this.state.time.s} 
        
    
    </div>
  )



}}
export default Airdrop;