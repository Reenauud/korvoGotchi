import { ImageBackground } from "expo-image";
import React, { useEffect, useState } from "react";
import { Dimensions, Image, View } from "react-native";
import * as Progress from 'react-native-progress';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Sprites } from "react-native-sprites";
import { useDispatch, useSelector } from "react-redux";
import Animation, { spriteRef } from "./Animation";
import CleanButton from "./Buttons/CleanButton";
import DrinkButton from "./Buttons/DrinkButton";
import EatButton from "./Buttons/EatButton";
import PET_STATE from "./petState";
import { changePetState } from "./Slices/petStateSlice";
import { RootState } from "./Store";



export default function App() {

  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height - 100;
  const [foodBar, setFoodBar] = useState<number>(1)
  const [drinkBar, setDrinkbar] = useState<number>(1)
  const [happyBar, setHappyBar] = useState<number>(1)
  const [runAnimation, setRunAnimation] = useState<boolean>(false);



  // const [petState, setPetState] = useState<string>(PET_STATE.HAPPY)

  const petState = useSelector((state: RootState) => state.state.value)
  const drinkState = useSelector((state: RootState) => state.drink.value)
  const eatState = useSelector((state: RootState) => state.eat.value)
  const dispatch = useDispatch()





  const getFood = () => {


    setRunAnimation(true)

  }



  useEffect(() => {
    const interval = setInterval(() => {

      setDrinkbar(prev => Math.max(0, prev - 0.05))
      setFoodBar(prev => Math.max(0, prev - 0.05))

      setHappyBar(prev => Math.max(0, prev - 0.1))


    }, 100000)

    return () => clearInterval(interval)
  }, [])



  useEffect(() => {
    if (foodBar <= 0 || drinkBar <= 0) {
      dispatch(changePetState(PET_STATE.DEAD))
      // setPetState(PET_STATE.DEAD)

    }
    else if (foodBar == 1 && drinkBar == 1 && happyBar < 1) {
      setHappyBar(1)
    }
    else if (drinkBar <= 0.5 && foodBar <= 0.5 && happyBar > 0) {
      // setPetState(PET_STATE.BAD)
      dispatch(changePetState(PET_STATE.BAD))


    }
    else if (happyBar <= 0.5) {
      dispatch(changePetState(PET_STATE.SAD))

      // setPetState(PET_STATE.SAD)

    }
    else if (happyBar == 1 && foodBar == 1 && drinkBar == 1) {

      dispatch(changePetState(PET_STATE.HAPPY))

      // setPetState(PET_STATE.HAPPY)


    }
    else {
      // setPetState(PET_STATE.IDLE)
      dispatch(changePetState(PET_STATE.IDLE))

    }

  }, [foodBar, drinkBar, happyBar])


  useEffect(() => {

    if (!drinkState && !eatState) {
      Animation(petState)
    } else if (drinkState) {
      console.log("drinkstate", drinkState)
      Animation(PET_STATE.DRINK)
      const interval = setInterval(() => {

        setDrinkbar(prev => Math.min(1, prev + 0.05))
      }, 1000);
      return (() => { clearInterval(interval) })
    } else {
      {
        Animation(PET_STATE.EAT)
        const interval = setInterval(() => {

          setFoodBar(prev => Math.min(1, prev + 0.05))


        }, 1000);

        return (() => { clearInterval(interval) })
        // setDrinkbar(drinkBar +0.05)
      }
    }


  }, [petState, drinkState, eatState])

  return (


    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        marginTop: 50,
        backgroundColor: "black"
      }}

    >





      <SafeAreaProvider style={{ backgroundColor: "black" }}>

        <SafeAreaView>



          <ImageBackground

            style={{ height: windowHeight, width: windowWidth }}

            source={require("../assets/images/background.jpeg")}

            children={

              <View style={{ display: "flex", alignItems: "center", marginTop:45 }}>
                  <View style={{ flexDirection: "row", justifyContent: "center", width: "100%", marginRight:15}}>
                    <Image source={require("../assets/images/carrot.png")} width={100} height={100}></Image>

                    <View style={{ justifyContent: "center" }}>
                      <Progress.Bar progress={foodBar} width={200} height={20} color="orange" />

                    </View>
                  </View>

                  <View style={{ flexDirection: "row", justifyContent: "center", marginTop:-65, marginRight:15 }}>
                    <Image source={require("../assets/images/water4.png")} width={100} height={100}></Image>

                    <View style={{ justifyContent: "center" }}>
                      <Progress.Bar progress={drinkBar} width={200} height={20} color="blue" />

                    </View>
                  </View>

                                    <View style={{ flexDirection: "row", justifyContent: "center", marginTop:-65, marginRight:15 }}>
                    <Image source={require("../assets/images/happy.png")} width={100} height={100}></Image>

                    <View style={{ justifyContent: "center" }}>
                  <Progress.Bar progress={happyBar} width={200} height={20} color="green" />

                    </View>
                  </View>

                <View style={{ marginTop: 250 }}>
                  <Sprites



                    ref={spriteRef}
                    source={require("../assets/images/ab.png")}


                    columns={4}
                    rows={8}

                    animations={{


                      eat: { row: 0, startFrame: 0, endFrame: 3 },
                      sleep: { row: 4, startFrame: 0, endFrame: 3 },
                      drink: { row: 3, startFrame: 0, endFrame: 3 },
                      sad: { row: 2, startFrame: 0, endFrame: 3 },
                      happy: { row: 1, startFrame: 0, endFrame: 3 },
                      dead: { row: 6, startFrame: 0, endFrame: 3 },
                      idle: { row: 7, startFrame: 0, endFrame: 3 },
                      bad: { row: 5, startFrame: 0, endFrame: 3 },


                    }}
                  />
                </View>

                <View>

                  <View style={{ flexDirection: "row", justifyContent: "space-around" }}>

                    <EatButton></EatButton>

                    <DrinkButton></DrinkButton>
                    <CleanButton></CleanButton>
                  </View>


                </View>


              </View>

            }

          >

          </ImageBackground>

        </SafeAreaView>

      </SafeAreaProvider>




    </View>

  );



}
