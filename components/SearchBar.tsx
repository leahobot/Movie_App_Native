import { icons } from "@/constants/icons";
import React from "react";
import { Image, TextInput, View } from "react-native";

function SearchBar({ value, onPress, onChange, placeholder }: any) {
	return (
		<View
			className="flex-row items-center bg-dark-200 rounded-full"
			style={{ borderWidth: 1, borderColor: "#4b5563", padding: 14 }}>
			<Image
				source={icons.search}
				className="size-5"
				resizeMode="contain"
				tintColor="#ab8bff"
			/>
			<TextInput
				onPress={onPress}
				onChangeText={onChange}
				placeholder={placeholder}
				value={value}
				placeholderTextColor="#a8b5db"
				className="ml-2 flex-1 text-white"
			/>
		</View>
	);
}

export default SearchBar;
