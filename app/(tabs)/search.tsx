import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { updateSearchIndex } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";

const Search = () => {
	const [searchQuery, setSearchQuery] = useState("");

	const { data, loading, error, refetch, reset } = useFetch(
		() => fetchMovies({ query: searchQuery }),
		false
	);

	useEffect(() => {
		const getData = setTimeout(async () => {
			if (searchQuery.trim()) {
				await refetch();
			} else {
				reset();
			}
		}, 500);

		return () => clearTimeout(getData);

		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [searchQuery]);

	useEffect(() => {
		if (data && data.length > 0) {
			// Update search index in Appwrite
			updateSearchIndex(searchQuery, data[0]);
		}
	}, [data]);

	return (
		<View className="flex-1 bg-primary">
			<Image
				source={images.bg}
				className="flex-1 absolute w-full z-0"
				resizeMode="cover"
			/>

			<FlatList
				data={data}
				renderItem={({ item }) => <MovieCard {...item} />}
				keyExtractor={(item) => item.id.toString()}
				className="px-5"
				numColumns={3}
				columnWrapperStyle={{
					justifyContent: "center",
					gap: 16,
					marginVertical: 16,
				}}
				contentContainerStyle={{ paddingBottom: 100 }}
				ListHeaderComponent={
					<>
						<View className="w-full flex-row justify-center items-center mt-20">
							<Image
								source={icons.logo}
								className="w-12 h-10"
							/>
						</View>

						<View className="my-5">
							<SearchBar
								placeholder="Search movies..."
								value={searchQuery}
								onChange={(text: string) =>
									setSearchQuery(text)
								}
							/>
						</View>

						{loading && (
							<ActivityIndicator
								size="large"
								color="#0000ff"
								className="my-3"
							/>
						)}

						{error && (
							<Text className="text-red-500 px-5 my-3">
								Error: {error?.message}
							</Text>
						)}

						{!loading &&
							!error &&
							searchQuery.trim() &&
							data &&
							data.length > 0 && (
								<Text className="text-xl text-white font-bold">
									Search Results for{" "}
									<Text className="text-accent">
										{searchQuery}
									</Text>
								</Text>
							)}
					</>
				}
				ListEmptyComponent={
					!loading && !error ? (
						<View className="mt-10 px-5">
							<Text className="text-center text-gray-500">
								{searchQuery?.trim()
									? "No results found"
									: "Search for movies"}
							</Text>
						</View>
					) : null
				}
			/>
		</View>
	);
};

export default Search;
