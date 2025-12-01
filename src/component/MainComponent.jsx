import React from 'react'
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Prayer from './Prayer';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import axios from "axios";
import { useState, useEffect }  from 'react';
import moment from "moment";




   
export default function MainComponent() {
const [timings, setTimings] = useState({
            "Fajr": "06:30",
            "Dhuhr": "13:05",
            "Asr": "15:35",
            "Maghrib": "17:58",
            "Isha": "19:15",
            
 });  // timing is for exposing and reding data settiming is for writing and changing result 
 /* const data = axios.get("https://api.aladhan.com/v1/timingsByCity?country=ES&city=Madrid")  */ // api and bringing data outside component cause side effect
 const [selectedCity, setSelectedCity] = useState({
  displayName: "Madrid",
  apiName: "Madrid",
 });
 const [remainingTimes, setRemainingTime] = useState("");
 const [nextPrayerIndex, setNextPrayerIndex] = useState([0]);
 const [today, setToday] = useState ("");
 const [timer, setTimer] = useState("10");

 const avilableCity = [
 {
   displayName: "Madrid",
   apiName: "Madrid",
  
 },
 {
   displayName: "Malaga",
   apiName: "Malaga",
  
 },
 {
   displayName: "Valencia",
  apiName: "Valencia",
  
 },

 ]
 const nxtPrayer = [
     {key:"Fajr", dispName: "fajr"},
     {key:"Dhuhr", dispName: "dhuhr"},
     {key:"Asr", dispName: "asr"},
     {key:"Maghrib", dispName: "maghrib"},
     {key:"Isha", dispName: "isha"},
 ]
   
  const getTiming = async () =>{
  const response = await axios.get(`https://api.aladhan.com/v1/timingsByCity?country=ES&city=${selectedCity.apiName}`);
   setTimings(response.data.data.timings);
  };
  useEffect(() => {   // is not possible to use aync inside useeffect thats why we made variable getTiming
    getTiming();
   
   
   
  },[selectedCity]);

 useEffect(() => {
   let interval = setInterval(() => {
      
        setupCountDownTimer();
                               // react makes side effect behind scen when mounting the component for that reason that code not work you need to clear this side efect
    
    }, 1000);
     const t = moment(); // moment is a library that settle you time npm install moment
    setToday(t.format("MMM Do YYY | h:mm"))
    return () => {
      clearInterval(interval); // here we used this function with return to clear the side effect caused each time react make mounting or reender to the component
    };
 }, [timings]);
    const setupCountDownTimer = () => {
      const momentNow = moment();
      let prayerIndex = 2;
      if (
       momentNow.isAfter(moment(timings["Fajr"], "hh:mm")) &&
       momentNow.isBefore(moment(timings["Dhuhr"], "hh:mm"))
      ) {
        prayerIndex = 1;
      } else if (
         momentNow.isAfter(moment(timings["Dhuhr"], "hh:mm")) &&
         momentNow.isBefore(moment(timings["Asr"], "hh:mm"))
      ) {
        prayerIndex = 2;
      }  else if  (
         momentNow.isAfter(moment(timings["Asr"], "hh:mm")) &&
         momentNow.isBefore(moment(timings["Maghrib"], "hh:mm"))
      ) {
        prayerIndex = 3;
      }  else if (
         momentNow.isAfter(moment(timings["Maghrib"], "hh:mm")) &&
         momentNow.isBefore(moment(timings["Isha"], "hh:mm"))
      ) {
        prayerIndex = 4;
      }  else  {
        prayerIndex = 0;
      }
       setNextPrayerIndex(prayerIndex);
       // now afterknowing what the next prayer is, we can setup the countdown by geting the prayer time
       const prayerTimeObject = nxtPrayer[prayerIndex];
       const nextPrayerTimer = timings[prayerTimeObject.key];
       const nextPrayerTimeMoment = moment(nextPrayerTimer, "hh:mm");
      
       let remainingTime = moment(nextPrayerTimer, "hh:mm").diff(momentNow);
       if (remainingTime < 0){
        const middNight = moment("23:59", "hh:mm").diff(momentNow);
        const fajrNextPrayer = nextPrayerTimeMoment.diff(moment("00:00","hh:mm"));
        const totalDifferance = middNight + fajrNextPrayer;
         remainingTime = totalDifferance
       }

       const durationRemainingTime = moment.duration(remainingTime); // duration function used to convert the duration that apear -56656665 into duration that we understand it 10:56:65
              setRemainingTime(`${durationRemainingTime.hours()} : ${durationRemainingTime.minutes()} : ${durationRemainingTime.seconds()}`);
       
      
      const Fajr = timings["Fajr"];
      const fajrMoment = moment(Fajr, "hh:mm"); // here is to convert time moment into object
      console.log(momentNow.isBefore(fajrMoment)); // isafter function compare time now with next prayer
    }
    const handleCityChange = (event) => {
   const selectObject = avilableCity.find((city) => {
    return city.apiName == event.target.value;
   })
    setSelectedCity(selectObject)
  };
  return (<>
  {/*top row section*/}
   <Box sx={{ flexGrow: 1 }}>
     <Grid container  spacing={2}>
        <Grid size={6}>
     <div>
        
        <stack style={{color: "white"}}>
          <h2>{today}</h2>
          <h2>{selectedCity.displayName}</h2>
        </stack>
        
      </div>
        </Grid>
     <Grid size={6}>
    <div >
       <stack style={{color: "white"}}>
      <h2> left to next salat {nxtPrayer[nextPrayerIndex].dispName}</h2>
      <h2>{remainingTimes}</h2>
      
      </stack>
    </div>
        </Grid>



  </Grid>
  </Box>
   {/*top row section*/}
  <Divider style={{borderColor:"black"}}/>
  {/* prayer cards */} 

   <Stack
        direction="row"   justifyContent={"space-around"} style={{marginTop:"50px"}}
       
      >
       <Prayer name="Fajr" time={timings.Fajr} image="./src/assets/image1.jpg"/>
       <Prayer name="Dhuhr" time={timings.Dhuhr} image="./src/assets/image2.jpg"/>
       <Prayer name="Asr" time={timings.Asr} image="./src/assets/image3.jpg"/>
       <Prayer name="Maghrib" time={timings.Maghrib} image="./src/assets/image4.jpg"/>
       <Prayer name="Ichaa" time={timings.Isha} image="./src/assets/image5.jpg"/>
       
   </Stack>
    {/* prayer card*/}
    <Stack direction={"row"} justifyContent={"center"} style={{marginTop:"40px"}}>
     <FormControl style={{width:"20%"}}>
        <InputLabel id="demo-simple-select-label">city</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          onChange={handleCityChange}
       
         
        >
          {avilableCity.map((city) => {
            return (
               <MenuItem value={city.apiName} key={city.apiName}
          >
            {city.displayName}
            </MenuItem>
            );
          })}
         
          
        </Select>
      </FormControl>

    </Stack>
        
  
      </>
   );
}
