import { Button, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.head}>
        <Text style={styles.HeaderText}>Personal To do list</Text>
      </View>
      <View style={styles.inputField}>
        <View>
          <TextInput
          placeholder='Enter your task here'
          />
        </View>
        <View>
          <Pressable style={styles.btn}><Text>Add Task</Text></Pressable>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  head:{
    justifyContent : 'center',
    alignItems :'center'
  },
  HeaderText:{
    fontWeight: 'bold',
    fontSize : 35
  },
  inputField:{
    flexDirection : "row",
    alignItems : 'center',
    justifyContent : 'space-between',
    paddingHorizontal: 10,
    marginTop : 25,
  },
  btn:{
    backgroundColor: 'green',
    paddingVertical : 10,
    paddingHorizontal : 25,
    borderRadius : 50
  } 
})