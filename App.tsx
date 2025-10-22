import { StyleSheet, Text, View, FlatList } from "react-native";
import PostCard from "./components/PostCard";
import { SafeAreaView } from "react-native-safe-area-context";
import { datas } from "./DATA/data";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={datas}
        ListHeaderComponent={<Text style={styles.header}>Rutragram</Text>}
        renderItem={({ item }) => (
          <PostCard
            name={item.name}
            profileImage={item.profileImage}
            caption={item.caption}
            postImage={item.postImage}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    fontWeight: "600",
    padding: 20,
    backgroundColor: "white",
  },
  container: {
    flex: 1,
    backgroundColor: "#eeeeeeff",
  },
});
