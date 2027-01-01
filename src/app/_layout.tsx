import { Stack } from "expo-router";
import { View, Text, TextInput, TouchableOpacity, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css"
const properties=[
  {id:"1",title:"modern villa", city:"itahari"},
  {id:"2",title:"sea view", city:"madhumalla"},
]
export default function RootLayout() {
  return (
    <SafeAreaView>
      <View style={{ padding: 16 }}>
        <Text>Hello world</Text>

        <TextInput
          placeholder="enter your name..."
          placeholderTextColor="#999"
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 8,
            padding: 10,
            marginTop: 12,
          }}
        />

        <TouchableOpacity
          onPress={() => alert("searching!!!")}
          style={{

            backgroundColor: "#2563EB",
            padding: 12,
            borderRadius: 8,
            marginTop: 10,
            alignItems: "center",
          }} >
          <Text style={{ color: "white", fontWeight: "bold" }}>Search</Text>
        </TouchableOpacity>
      </View>
     <FlatList 
     data={properties}
     keyExtractor={(item)=>item.id}
     contentContainerStyle={{padding:16}}
     renderItem={({item})=>(
      <View style={{
        backgroundColor:"#f9f9f9",
        padding:12,
        borderRadius:20,
        marginBottom:10,
      }}>
        <Text style={{fontWeight:"bold"}}>{item.title}</Text>
        <Text style={{color:"#2563eb"}}>{item.city}</Text>
      </View>
     )}
      />
    </SafeAreaView>
  );
}
