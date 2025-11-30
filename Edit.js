import React, {useState} from 'react';
import {datasource} from './Data';
import {View, Text, TextInput, Button, SafeAreaView, StyleSheet, Alert} from 'react-native';

export default function Edit({navigation, route}) {
    const [letter, setLetter] = useState(route.params.key);

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.label}>Letter:</Text>

            <TextInput
                value={letter}
                onChangeText={setLetter}
                maxLength={1}
                style={styles.input}
            />

            <View style={styles.buttonRow}>
                <View style={styles.buttonWrapper}>
                    <Button title="Save" onPress={() => {
                        let indexnum = 1
                        if (route.params.type === 'Vowels') {
                            indexnum = 0
                        }
                        datasource[indexnum].data[route.params.index].key = letter
                        navigation.navigate('Home')
                    }}/>
                </View>
                <View style={styles.buttonWrapper}>
                    <Button title="Delete" onPress={() => {
                        let indexnum = 1
                        if (route.params.type === 'Vowels') {
                            indexnum = 0
                        }
                        Alert.alert('Are You Sure?', '',
                            [{
                                text: 'Yes', onPress: () => {
                                    datasource[indexnum].data.splice(route.params.index, 1)
                                    navigation.navigate('Home')
                                }},
                                {text: 'No'}])
                    }}/>
                </View>
            </View>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    label: {
        fontSize: 18,
        marginBottom: 6
    },
    input: {
        borderWidth: 1,
        padding: 8,
        width: 60,
        marginBottom: 20,
        textAlign: 'center'
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 10
    },
    buttonWrapper: {
        flex: 1
    }
});