import { Client, ID, Query, TablesDB } from "react-native-appwrite";

const DATABASE_ID: string = process.env.EXPO_PUBLIC_APPWRITE_DB!;
const COLLECTION_ID: string = process.env.EXPO_PUBLIC_APPWRITE_DB_TABLE!;

const client = new Client()
	.setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
	.setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const tablesDB = new TablesDB(client);

export const updateSearchIndex = async (query: string, movie: any) => {
	try {
		const result = await tablesDB.listRows({
			databaseId: DATABASE_ID,
			tableId: COLLECTION_ID,
			queries: [Query.equal("searchValue", query)],
		});

		if (result.rows?.length > 0) {
			const document = result.rows[0];

			await tablesDB.updateRow({
				databaseId: DATABASE_ID,
				tableId: COLLECTION_ID,
				rowId: document.$id,
				data: {
					count: document.count + 1,
				},
			});
		} else {
			await tablesDB.createRow({
				databaseId: DATABASE_ID,
				tableId: COLLECTION_ID,
				rowId: ID.unique(),
				data: {
					searchValue: query,
					movie_id: movie.id,
					title: movie.title,
					count: 1,
					poster_url:
						"https://image.tmdb.org/t/p/w500" + movie.poster_path,
				},
			});
		}
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const getTrendingMovies = async (): Promise<any> => {
	try {
		const result = await tablesDB.listRows({
			databaseId: DATABASE_ID,
			tableId: COLLECTION_ID,
			queries: [Query.limit(5), Query.orderDesc("count")],
		});

		return result?.rows;
	} catch (error) {
		console.log(error);
		throw error;
	}
};
