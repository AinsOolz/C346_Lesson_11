import React, {useState} from 'react'
import {datasource} from "./Data";
import {Button, TextInput, View, Text, StyleSheet} from "react-native";
import {Picker} from "@react-native-picker/picker";


function Add({navigation}) {
    const [letter, SetLetter] = useState('')
    const [letterType, SetLetterType] = useState()

    return (
        <View>
            <Text>Letter:</Text>
            <TextInput value={letter} onChangeText={SetLetter} style={{borderWidth: 1}} />
            <Picker
                selectedValue={letterType}
                onValueChange={(value) => SetLetterType(value)}
            >
                <Picker.Item label="Vowels" value='Vowels'/>
                <Picker.Item label="Consonants" value='Consonants'/>
            </Picker>
            <Button title="Submit"
                    onPress={() => {
                        let item = {key: letter}
                        let indexnum = 1
                        if (letterType == 'Vowels') {
                            indexnum = 0
                        }
                        datasource[indexnum].data.push(item)
                        navigation.navigate('Home')
                    }}
            />
        </View>
    )
}

export default Add