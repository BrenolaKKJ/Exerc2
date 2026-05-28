import { View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";

export default function Home() {

  const [mostrar, setMostrar] = useState(false);

  return (

    <View
      style={{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"black"
      }}
    >

      <TouchableOpacity
        onPress={() => setMostrar(!mostrar)}
        style={{
          backgroundColor:"blue",
          padding:15,
          borderRadius:10
        }}
      >

        <Text style={{color:"white"}}>
          Mostrar Perfil
        </Text>

      </TouchableOpacity>

      {mostrar && (

        <View style={{marginTop:20}}>

          <Text style={{color:"white"}}>
            Nome: Breno
          </Text>

          <Text style={{color:"white"}}>
            Idade: 18
          </Text>

          <Text style={{color:"white"}}>
            Curso: DS
          </Text>

        </View>

      )}

    </View>

  );
}