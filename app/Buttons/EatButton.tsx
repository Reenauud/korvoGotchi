import { Image, TouchableOpacity, View } from "react-native"
import { useDispatch, useSelector } from "react-redux"
import { changeEatState } from "../Slices/giveEatSlice"
import { RootState } from "../Store"




const EatButton = () => {

    const petState = useSelector((state: RootState) => state.state.value)
    const giveWater = useSelector((state: RootState) => state.drink.value)
    const dispatch = useDispatch()
    const oldState = petState


    const onsubmit = () => {


        dispatch(changeEatState(true))

        const timeout = setTimeout(() => {

            dispatch(changeEatState(false))

        }, 5000)

        return (() => { clearTimeout(timeout) })

    }

    return (
        <View>

            <TouchableOpacity 
            onPress={()=> {onsubmit()}}
            >
                    <Image source={require("../../assets/images/buttonEat3.png")} width={100} height={100}></Image>
            </TouchableOpacity>


        </View>

    )
}

export default EatButton