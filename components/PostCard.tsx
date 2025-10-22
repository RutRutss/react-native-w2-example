import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";

type PostCardProp = {
  name: string;
  profileImage: string;
  postImage: string;
  caption: string;
};

export default function PostCard({
  name,
  profileImage,
  postImage,
  caption,
}: PostCardProp) {
  const [like, setLike] = useState(0);

  return (
    <View style={styles.box}>
      <View style={styles.top}>
        <Image source={{ uri: profileImage }} style={styles.profileImage} />
        <Text>{name}</Text>
      </View>
      <Text style={styles.caption}>{caption}</Text>
      {postImage && (
        <Image source={{ uri: postImage }} style={styles.postImage} />
      )}

      <View style={styles.actionBar}>
        <TouchableOpacity onPress={() => setLike(like + 1)}>
          {" "}
          <FontAwesome6 name="heart" size={26} />
        </TouchableOpacity>
        <Text>{like}</Text>
        <FontAwesome6 name="comment" size={26} />
        <FontAwesome6 name="paper-plane" size={26} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 20, margin: 10, backgroundColor: "white", borderRadius: 8 },
  top: { flexDirection: "row", gap: 10, alignItems: "center" },
  caption: { marginVertical: 10 },
  postImage: { width: "100%", height: 300 },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  actionBar: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
    alignItems: "center",
  },
});
