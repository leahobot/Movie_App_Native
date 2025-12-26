import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
	ActivityIndicator,
	FlatList,
	Image,
	RefreshControl,
	ScrollView,
	Text,
	View,
} from "react-native";

import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import TrendingMovies from "@/components/TrendingMovies";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";

export default function Index() {
	const router = useRouter();
	const [refreshing, setRefreshing] = useState(false);

	const fetchLatest = useCallback(() => fetchMovies({ query: "" }), []);
	const fetchTrending = useCallback(() => getTrendingMovies(), []);

	const {
		data: movies,
		loading,
		error,
		refetch: refetchLatest,
	} = useFetch(fetchLatest);

	const {
		data: trendingMovies,
		loading: trendingLoading,
		error: trendingError,
		refetch: refetchTrending,
	} = useFetch(fetchTrending);

	const onRefresh = async () => {
		setRefreshing(true);
		await Promise.all([refetchLatest(), refetchTrending()]);
		setRefreshing(false);
	};

	const isLoading = loading || trendingLoading;
	const isError = error || trendingError;

	return (
		<View className="flex-1 bg-primary">
			<Image
				source={images.bg}
				className="absolute w-full z-0"
			/>

			<ScrollView
				className="flex-1 px-5"
				showsVerticalScrollIndicator={false}
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={onRefresh}
						tintColor="#fff"
					/>
				}
				contentContainerStyle={{
					paddingBottom: 40,
				}}>
				<Image
					source={icons.logo}
					className="w-12 h-10 mt-20 mb-5 mx-auto"
				/>

				{isLoading ? (
					<ActivityIndicator
						size="large"
						color="#fff"
						className="mt-10"
					/>
				) : isError ? (
					<Text className="text-white text-center mt-10">
						{error?.message || trendingError?.message}
					</Text>
				) : (
					<View>
						<SearchBar
							onPress={() => router.push("/search")}
							placeholder="Search a movie"
						/>

						{trendingMovies?.length > 0 && (
							<View className="mt-10">
								<Text className="text-lg text-white font-bold mb-3">
									Trending Movies
								</Text>

								<FlatList
									data={trendingMovies}
									keyExtractor={(item) => item.movie_id}
									renderItem={({ item, index }) => (
										<TrendingMovies
											movie={item}
											index={index}
										/>
									)}
									horizontal
									showsHorizontalScrollIndicator={false}
									ItemSeparatorComponent={() => (
										<View className="w-4" />
									)}
								/>
							</View>
						)}

						<Text className="text-lg text-white font-bold mt-8 mb-3">
							Latest Movies
						</Text>

						<FlatList
							data={movies}
							keyExtractor={(item) => item.id.toString()}
							renderItem={({ item }) => <MovieCard {...item} />}
							numColumns={3}
							scrollEnabled={false}
							columnWrapperStyle={{
								gap: 20,
								marginBottom: 15,
							}}
						/>
					</View>
				)}
			</ScrollView>
		</View>
	);
}
