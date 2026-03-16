import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

export default function Index() {
  const [posts, setPosts] = useState<{id: number, title: string, body: string}[] | null>(null);

  useEffect ( () => {
    const loadPosts = async () => {
      const response = await fetch ('https://jsonplaceholder.typicode.com/posts')
      const data = await response.json()
      setPosts(data)
      console.log(data)
    }
    loadPosts()
  }, [])

  //https://jsonplaceholder.typicode.com/posts

  if (posts === null) return <View><Text>Aguarde...</Text></View>
  
  return (
    <View
    style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    }}
    >
        <Text>Consumindo uma API</Text>

        <FlatList
          data={posts}
          keyExtractor={(item) => item.id.toString()} 
          renderItem={({item}) => (

        <View>
          <Text>{item.title}</Text>
          <Text>{item.body}</Text>
        </View>
              
  )} 
          >
        </FlatList>
    </View>
  );
}
