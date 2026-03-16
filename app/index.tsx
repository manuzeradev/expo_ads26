import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, TextInput, View } from "react-native";
import axios from 'axios';

export default function Index() {

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [posts, setPosts] = useState<{id: number, name: string, username: string, email: string, phone: string}[] | null>(null);

  useEffect ( () => {
    const loadPosts = async () => {
      
      //const response = await fetch ('https://jsonplaceholder.typicode.com/posts')
      //const data = await response.json()
      //https://jsonplaceholder.typicode.com/posts

      const {data} = await axios.get ("https://jsonplaceholder.typicode.com/users")
      setPosts(data)
      setLoading(false)
      console.log(data)
    }
    loadPosts()
  }, [])
  

  const filteredPosts = posts?.filter(p => p.username.includes(search))
  

  if(loading) {
    return (
      <View>
        <ActivityIndicator size="large"/>
      <Text>Carregando...</Text>
      </View>
    )
  }  
  return (
    <View
    style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    }}
    >
        <Text>Consumindo uma API</Text>
        <TextInput value={search} onChangeText={setSearch} placeholder="Buscar..."></TextInput>
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id.toString()} 
          renderItem={({item}) => (

        <View>
          <Text><strong>{item.username}</strong></Text>
          <Text>{item.name}</Text>
          <Text>{item.email}</Text>
          <Text>{item.phone}</Text>
        </View>
              
  )} 
          >
        </FlatList>
    </View>
  );
}
