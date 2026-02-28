
import React from "react";
import { Text, View, Button, Image, FlatList, ScrollView } from "react-native";
import SearchBar from "../components/SearchBar";
import { useRouter } from "expo-router";

const Orders = () => {
  const router = useRouter();

  const fruits = [
    { id: "2", title: "Fade" },
    { id: "3", title: "Shaggy" },
    { id: "4", title: "pawpaw" },
  ];

  const ListHeader = () => (
    <Text
      style={{
        fontSize: 18,
        fontWeight: "bold",
        alignSelf: "center",
        marginBottom: 10,
      }}
    >
      STYLE LIST
    </Text>
  );

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Image
        source={require("../assets/images/barber.jpg")}
        style={{
          width: 300,
          height: 500,
          marginBottom: 10,
          alignSelf: "center",
        }}
      />

      
      <Text
        style={{
          fontSize: 20,
          marginVertical: 10,
          alignSelf: "center",
        }}
      >
        This is Orders Page
      </Text>

      <SearchBar />

      <FlatList
        data={fruits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={{ padding: 5, alignSelf: "center" }}>
            {item.title}
          </Text>
        )}
        ListHeaderComponent={ListHeader}
        scrollEnabled={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      <Button
        title="Go Back Home"
        onPress={() => router.push("/")}
        color="black"
      />
    </ScrollView>
  );
};

export default Orders;