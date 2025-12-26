import { icons } from "@/constants/icons";
import { getMoviesDetails } from "@/services/api";
import useFetch from "@/services/useFetch";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

const MovieInfo = ({
	label,
	value,
}: {
	label: string;
	value?: string | null;
}) => (
	<View className="flex-col items-start justify-center mt-5">
		<Text className="text-light-200 text-sm font-normal">{label}</Text>
		<Text className="text-light-100 font-semibold text-sm mt-2">
			{value || "N/A"}
		</Text>
	</View>
);

const MoviesDetails = () => {
	const router = useRouter();
	const { id } = useLocalSearchParams();
	const { data } = useFetch(() => getMoviesDetails(id as string));

	const handleGoBack = () => {
		router.back();
	};

	return (
		<View className="bg-primary flex-1">
			<ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
				<View>
					<Image
						className="w-full h-[550px]"
						source={{
							uri: `https://image.tmdb.org/t/p/w500${data?.poster_path}`,
						}}
						resizeMode="stretch"
					/>
				</View>

				<View className="flex-col items-start justify-center mt-5 px-5">
					<Text className="text-white font-bold text-xl">
						{data?.title}
					</Text>

					<View className="flex-row items-center gap-x-1 mt-2">
						<Text className="text-light-200  text-sm">
							{data?.release_date?.split("-")[0]}
						</Text>
						<Text className="text-light-200  text-sm">
							{data?.runtime}min
						</Text>
					</View>

					<View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
						<Image source={icons.star} />

						<Text className="text-white font-bold text-sm">
							{Math.round(data?.vote_average ?? 0)} / 10
						</Text>
						<Text className="text-light-200">
							({data?.vote_count} votes)
						</Text>
					</View>

					<MovieInfo
						label="Overview"
						value={data?.overview}
					/>
					<MovieInfo
						label="Genres"
						value={data?.genres
							?.map((genre) => genre.name)
							.join(", ")}
					/>

					<View className="flex flex-row flex-wrap justify-between w-1/2">
						<MovieInfo
							label="Budget"
							value={`$${
								data && data?.budget / 1_000_000
							} million`}
						/>

						<MovieInfo
							label="Revenue"
							value={`$${
								data && data?.revenue / 1_000_000
							} million`}
						/>

						<MovieInfo
							label="Production Companies"
							value={data?.production_companies
								?.map((company) => company.name)
								.join(", ")}
						/>
					</View>
				</View>
			</ScrollView>

			<TouchableOpacity
				className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50"
				onPress={handleGoBack}>
				<Image
					source={icons.arrow}
					className="size-5 mr-1 mt-0.5 rotate-180"
					tintColor="#FFFFFF"
					resizeMode="contain"
				/>
				<Text className="text-white font-sm text-base">Go Back</Text>
			</TouchableOpacity>
		</View>
	);
};

export default MoviesDetails;
