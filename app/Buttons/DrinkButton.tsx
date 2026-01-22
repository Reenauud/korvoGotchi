import { Image, TouchableOpacity, View } from "react-native"
import { useDispatch, useSelector } from "react-redux"
import { changeDrinkState } from "../Slices/giveWaterSlice"
import { RootState } from "../Store"




const DrinkButton = () => {

    const petState = useSelector((state: RootState) => state.state.value)
    const giveWater = useSelector((state: RootState) => state.drink.value)
    const dispatch = useDispatch()
    const oldState = petState


    const onsubmit = () => {


        dispatch(changeDrinkState(true))

        const timeout = setTimeout(() => {

            dispatch(changeDrinkState(false))

        }, 5000)

        return (() => { clearTimeout(timeout) })

    }

    return (
        <View>

            <TouchableOpacity
                onPress={() => { onsubmit() }}
            >
                <Image source={require("../../assets/images/buttonDrink1.png")} width={100} height={100}></Image>
            </TouchableOpacity>


        </View>

    )
}

export default DrinkButton