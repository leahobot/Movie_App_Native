import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const MovieCard = ({
	id,
	poster_path,
	title,
	vote_average,
	release_date,
}: any) => {
	const imageUri =
		poster_path && poster_path !== "null"
			? `https://image.tmdb.org/t/p/w500${poster_path}`
			: "https://placehold.co/600x400/1a1a1a/FFFFFF.png";

	return (
		<Link
			href={{
				pathname: "/movies/[id]",
				params: { id },
			}}
			asChild>
			<TouchableOpacity style={{ width: "30%" }}>
				<Image
					source={{ uri: imageUri }}
					style={{
						width: "100%",
						height: 208,
						borderRadius: 12,
					}}
					resizeMode="cover"
				/>

				<Text
					className="text-white text-sm mt-2"
					numberOfLines={1}>
					{title}
				</Text>

				<View className="flex-row items-center justify-start gap-x-1">
					<Image
						source={icons.star}
						className="size-4"
					/>
					<Text className="text-white font-bold uppercase text-xs">
						{Math.round((vote_average ?? 0) / 2)}
					</Text>
				</View>

				<View
					className="flex-row items-center justify-between"
					style={{
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "space-between",
						marginTop: 1,
					}}>
					<Text
						className="text-xs font-medium"
						style={{ color: "#888888" }}>
						{release_date?.split("-")[0]}
					</Text>

					<Text
						className="text-xs font-medium uppercase ml-2"
						style={{ color: "#888888" }}>
						Movie
					</Text>
				</View>
			</TouchableOpacity>
		</Link>
	);
};

export default MovieCard;
