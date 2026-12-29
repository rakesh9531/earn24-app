// import React, { useState, useCallback } from 'react';
// import {
//   View, Text, StyleSheet, SafeAreaView, ScrollView, FlatList,
//   Image, TouchableOpacity, ActivityIndicator
// } from 'react-native';
// import { useFocusEffect } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import SelectDropdown from 'react-native-select-dropdown';
// import Swiper from 'react-native-swiper';
// import { mlmService } from '../services/mlmService';
// import ProductCarousel from '../components/ProductCarousel';
// import FloatingCartBar from '../components/FloatingCartBar';
// import CartIcon from '../components/CartIcon'; 

// // Static components from your original code
// const OfferBanner = () => (
//   <View style={styles.bannerContainer}>
//     <View style={styles.bannerTextContent}>
//       <Text style={styles.bannerTitle}>Up to 30% offer</Text>
//       <Text style={styles.bannerSubtitle}>Enjoy our big offer</Text>
//       <TouchableOpacity style={styles.bannerButton}>
//         <Text style={styles.bannerButtonText}>Shop Now</Text>
//       </TouchableOpacity>
//     </View>
//     <Image source={require('../assets/images/banner.png')} style={styles.bannerImage} />
//   </View>
// );

// const CategoryItem = ({ item }) => (
//   <TouchableOpacity style={styles.categoryItem}>
//     <Image 
//       source={item.image_url ? { uri: `http://https://newapi.earn24.in${item.image_url}` } : require('../assets/images/banner.png')} 
//       style={styles.categoryImage} 
//     />
//     <Text style={styles.categoryName}>{item.name}</Text>
//   </TouchableOpacity>
// );

// // --- MAIN HOME SCREEN ---
// const HomeScreen = ({ navigation }) => {
//   const [selectedCategory, setSelectedCategory] = useState('All Categories');
//   const [homeData, setHomeData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState('');
//   const userPincode = '828207';

//   const loadData = useCallback(async () => {
//     // Don't set loading to true here, do it before the call
//     try {
//       const response = await mlmService.getHomeScreenData(userPincode);
//       if (response && response.status) {
//         setHomeData(response.data);
//       } else {
//         setError(response.message || "Failed to load data.");
//       }
//     } catch (e) {
//       console.error("Failed to load home screen data", e);
//       setError(e.message || "An error occurred.");
//     } finally {
//       setIsLoading(false);
//     }
//   }, [userPincode]);

//   useFocusEffect(
//     useCallback(() => {
//       setIsLoading(true); // Set loading to true right before fetching
//       loadData();
//     }, [loadData])
//   );

//   // --- THIS IS THE FIX ---
//   // We define categoryNames here, but we will use it inside the return statement
//   // so it has access to the latest `homeData`.
//   const categoryNames = ['All Categories', ...(homeData?.categories?.map(c => c.name) || [])];

//   if (isLoading) {
//     return <View style={styles.centeredLoader}><ActivityIndicator size="large" color="#0CA201" /></View>;
//   }

//   if (error) {
//     return <View style={styles.centeredLoader}><Text style={styles.errorText}>{error}</Text></View>;
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <SelectDropdown
//           data={categoryNames} // This now uses the correctly calculated array
//           onSelect={(selectedItem) => setSelectedCategory(selectedItem)}
//           defaultValueByIndex={0}
//           renderButton={(selectedItem, isOpened) => (
//             <View style={styles.headerLeft}>
//               <Icon name="grid" size={24} color="#333" />
//               <Text style={styles.headerTitle}>{selectedItem || 'All Categories'}</Text>
//               <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} size={24} color="#333" />
//             </View>
//           )}
//           renderItem={(item, index, isSelected) => (
//             <View style={{ ...styles.dropdownItemStyle, ...(isSelected && { backgroundColor: '#D2D9DF' }) }}>
//               <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
//             </View>
//           )}
//           showsVerticalScrollIndicator={false}
//           dropdownStyle={styles.dropdownMenuStyle}
//         />
//         {/* <TouchableOpacity><Icon name="basket-outline" size={28} color="#333" /></TouchableOpacity> */}
//         <CartIcon />
//       </View>

//       <ScrollView showsVerticalScrollIndicator={false}>
//         <View style={styles.content}>
//           <OfferBanner />

//           {homeData?.categories && homeData.categories.length > 0 &&
//             <FlatList
//               data={homeData.categories}
//               renderItem={({ item }) => <CategoryItem item={item} />}
//               keyExtractor={(item) => item.id.toString()}
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               style={styles.categoryList}
//             />
//           }

//           {homeData?.productSections?.map(section => (
//             <ProductCarousel
//                 key={section.id}
//                 section={section}
//                 onProductPress={(product) => navigation.navigate('ProductDetails', { product: product })}
//                 onSeeAllPress={(s) => {/* Navigate to category page */}}
//             />
//           ))}
//         </View>
//       </ScrollView>
//        <FloatingCartBar />
//     </SafeAreaView>
//   );
// };


// const styles = StyleSheet.create({
//   // ------------------ General Layout ------------------
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },
//   centeredLoader: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   content: {
//     paddingBottom: 20,
//   },
//   errorText: {
//     fontSize: 16,
//     color: 'red',
//   },

//   // ------------------ Header ------------------
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//     paddingTop: 50,
//     paddingBottom: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   headerLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginLeft: 10,
//     marginRight: 5,
//   },

//   // ------------------ Dropdown ------------------
//   dropdownMenuStyle: {
//     backgroundColor: '#E9ECEF',
//     borderRadius: 8,
//   },
//   dropdownItemStyle: {
//     width: '100%',
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     paddingVertical: 12,
//   },
//   dropdownItemTxtStyle: {
//     flex: 1,
//     fontSize: 18,
//     fontWeight: '500',
//     color: '#151E26',
//   },

//   // ------------------ Banner ------------------
//   bannerContainer: {
//     flexDirection: 'row',
//     backgroundColor: '#E0F2F1',
//     borderRadius: 15,
//     overflow: 'hidden',
//     marginTop: 10,
//     marginHorizontal: 20,
//     height: 150,
//     alignItems: 'center',
//   },
//   bannerTextContent: {
//     flex: 1,
//     paddingLeft: 20,
//   },
//   bannerImage: {
//     width: 150,
//     height: '100%',
//     resizeMode: 'cover',
//   },
//   bannerTitle: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#264653',
//   },
//   bannerSubtitle: {
//     fontSize: 14,
//     color: '#2A9D8F',
//     marginTop: 5,
//   },
//   bannerButton: {
//     backgroundColor: '#0CA201',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     marginTop: 15,
//     alignSelf: 'flex-start',
//   },
//   bannerButtonText: {
//     color: 'white',
//     fontWeight: 'bold',
//   },

//   // ------------------ Categories ------------------
//   categoryList: {
//     marginVertical: 20,
//     paddingHorizontal: 20,
//   },
//   categoryItem: {
//     alignItems: 'center',
//     marginRight: 15,
//   },
//   categoryImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     backgroundColor: '#F3F3F3',
//     padding: 10,
//     resizeMode: 'contain',
//   },
//   categoryName: {
//     marginTop: 5,
//     fontSize: 12,
//   },
// });



// export default HomeScreen;














// import React, { useState, useCallback, useEffect } from 'react';
// import {
//   View, Text, StyleSheet, SafeAreaView, ScrollView, FlatList,
//   Image, TouchableOpacity, ActivityIndicator, RefreshControl
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import SelectDropdown from 'react-native-select-dropdown';
// import { mlmService } from '../services/mlmService';
// import ProductCarousel from '../components/ProductCarousel';
// import FloatingCartBar from '../components/FloatingCartBar';
// import CartIcon from '../components/CartIcon';
// import PincodeModal from '../components/PincodeModal'; // Import PincodeModal
// import { usePincode } from '../context/PincodeContext'; // Import usePincode hook

// // --- Static Components ---
// const OfferBanner = () => (
//   <View style={styles.bannerContainer}>
//     <View style={styles.bannerTextContent}>
//       <Text style={styles.bannerTitle}>Up to 30% offer</Text>
//       <Text style={styles.bannerSubtitle}>Enjoy our big offer</Text>
//       <TouchableOpacity style={styles.bannerButton}>
//         <Text style={styles.bannerButtonText}>Shop Now</Text>
//       </TouchableOpacity>
//     </View>
//     <Image source={require('../assets/images/banner.png')} style={styles.bannerImage} />
//   </View>
// );

// const CategoryItem = ({ item, navigation }) => (
//   <TouchableOpacity 
//     style={styles.categoryItem} 
//     onPress={() => navigation.navigate('CategoryProducts', { categoryId: item.id, categoryName: item.name })}
//   >
//     <Image 
//       source={item.image_url ? { uri: `http://https://newapi.earn24.in${item.image_url}` } : require('../assets/images/banner.png')} 
//       style={styles.categoryImage} 
//     />
//     <Text style={styles.categoryName} numberOfLines={1}>{item.name}</Text>
//   </TouchableOpacity>
// );

// // --- MAIN HOME SCREEN ---
// const HomeScreen = ({ navigation }) => {
//   const { pincode, isLoadingPincode } = usePincode();

//   const [homeData, setHomeData] = useState(null);
//   const [isLoading, setIsLoading] = useState(false); // For data fetching
//   const [error, setError] = useState('');

//   // A memoized function to fetch data based on the current pincode
//   const loadData = useCallback(async (currentPincode) => {
//     if (!currentPincode) return;

//     setIsLoading(true);
//     setError('');
//     try {
//       const response = await mlmService.getHomeScreenData(currentPincode);
//       if (response && response.status) {
//         setHomeData(response.data);
//       } else {
//         setError(response.message || "Failed to load data.");
//       }
//     } catch (e) {
//       console.error("Failed to load home screen data", e);
//       setError(e.message || "An error occurred.");
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   // Effect to trigger data fetching when the pincode is available or changes
//   useEffect(() => {
//     if (!isLoadingPincode && pincode) {
//       loadData(pincode);
//     }
//   }, [pincode, isLoadingPincode, loadData]);

//   const categoryNames = ['All Categories', ...(homeData?.categories?.map(c => c.name) || [])];

//   // --- Render logic based on the current state ---

//   // State 1: Checking for a saved pincode
//   if (isLoadingPincode) {
//     return <View style={styles.centeredLoader}><ActivityIndicator size="large" color="#0CA201" /></View>;
//   }

//   // State 2: No pincode found, force user to enter one
//   if (!pincode) {
//     return <PincodeModal visible={true} />;
//   }

//   // State 3: Pincode exists, but we are loading data for the first time
//   if (isLoading && !homeData) {
//     return <View style={styles.centeredLoader}><ActivityIndicator size="large" color="#0CA201" /></View>;
//   }

//   // State 4: An error occurred during data fetching
//   if (error) {
//     return (
//       <View style={styles.centeredLoader}>
//         <Text style={styles.errorText}>{error}</Text>
//         <TouchableOpacity onPress={() => loadData(pincode)}>
//           <Text style={styles.retryText}>Tap to retry</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   // State 5: Success! Render the main screen content
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <SelectDropdown
//           data={categoryNames}
//           onSelect={(selectedItem) => {
//             if (selectedItem !== 'All Categories') {
//               const category = homeData?.categories?.find(c => c.name === selectedItem);
//               if (category) {
//                 navigation.navigate('CategoryProducts', { categoryId: category.id, categoryName: category.name });
//               }
//             }
//           }}
//           defaultValueByIndex={0}
//           renderButton={(selectedItem, isOpened) => (
//             <View style={styles.headerLeft}>
//               <Icon name="grid" size={24} color="#333" />
//               <Text style={styles.headerTitle}>{selectedItem || 'All Categories'}</Text>
//               <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} size={24} color="#333" />
//             </View>
//           )}
//           renderItem={(item, index, isSelected) => (
//             <View style={{ ...styles.dropdownItemStyle, ...(isSelected && { backgroundColor: '#D2D9DF' }) }}>
//               <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
//             </View>
//           )}
//           showsVerticalScrollIndicator={false}
//           dropdownStyle={styles.dropdownMenuStyle}
//         />
//         <CartIcon />
//       </View>

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//         refreshControl={
//           <RefreshControl refreshing={isLoading} onRefresh={() => loadData(pincode)} colors={["#0CA201"]} tintColor={"#0CA201"} />
//         }
//       >
//         <OfferBanner />

//         {homeData?.categories && homeData.categories.length > 0 &&
//           <FlatList
//             data={homeData.categories}
//             renderItem={({ item }) => <CategoryItem item={item} navigation={navigation} />}
//             keyExtractor={(item) => item.id.toString()}
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.categoryList}
//           />
//         }

//         {homeData?.productSections?.map(section => (
//           <ProductCarousel
//             key={section.id}
//             section={section}
//             onProductPress={(product) => navigation.navigate('ProductDetails', { product: product })}
//             onSeeAllPress={(s) => navigation.navigate('CategoryProducts', { categoryId: s.id, categoryName: s.title.replace('Best in ', '') })}
//           />
//         ))}
//       </ScrollView>
//        <FloatingCartBar />
//     </SafeAreaView>
//   );
// };


// const styles = StyleSheet.create({
//   // ------------------ General Layout ------------------
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },
//   centeredLoader: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   content: {
//     paddingBottom: 20,
//   },
//   errorText: {
//     fontSize: 16,
//     color: 'red',
//   },

//   // ------------------ Header ------------------
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//     paddingTop: 50,
//     paddingBottom: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   headerLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginLeft: 10,
//     marginRight: 5,
//   },

//   // ------------------ Dropdown ------------------
//   dropdownMenuStyle: {
//     backgroundColor: '#E9ECEF',
//     borderRadius: 8,
//   },
//   dropdownItemStyle: {
//     width: '100%',
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     paddingVertical: 12,
//   },
//   dropdownItemTxtStyle: {
//     flex: 1,
//     fontSize: 18,
//     fontWeight: '500',
//     color: '#151E26',
//   },

//   // ------------------ Banner ------------------
//   bannerContainer: {
//     flexDirection: 'row',
//     backgroundColor: '#E0F2F1',
//     borderRadius: 15,
//     overflow: 'hidden',
//     marginTop: 10,
//     marginHorizontal: 20,
//     height: 150,
//     alignItems: 'center',
//   },
//   bannerTextContent: {
//     flex: 1,
//     paddingLeft: 20,
//   },
//   bannerImage: {
//     width: 150,
//     height: '100%',
//     resizeMode: 'cover',
//   },
//   bannerTitle: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#264653',
//   },
//   bannerSubtitle: {
//     fontSize: 14,
//     color: '#2A9D8F',
//     marginTop: 5,
//   },
//   bannerButton: {
//     backgroundColor: '#0CA201',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     marginTop: 15,
//     alignSelf: 'flex-start',
//   },
//   bannerButtonText: {
//     color: 'white',
//     fontWeight: 'bold',
//   },

//   // ------------------ Categories ------------------
//   categoryList: {
//     marginVertical: 20,
//     paddingHorizontal: 20,
//   },
//   categoryItem: {
//     alignItems: 'center',
//     marginRight: 15,
//   },
//   categoryImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     backgroundColor: '#F3F3F3',
//     padding: 10,
//     resizeMode: 'contain',
//   },
//   categoryName: {
//     marginTop: 5,
//     fontSize: 12,
//   },
// });

// export default HomeScreen;







// Working code 

// import React, { useState, useCallback, useEffect } from 'react';
// import {
//   StyleSheet, SafeAreaView, FlatList,
//   View, Text, ActivityIndicator, RefreshControl, TouchableOpacity
// } from 'react-native';
// import { mlmService } from '../services/mlmService';
// import ProductCarousel from '../components/ProductCarousel';
// import FloatingCartBar from '../components/FloatingCartBar';
// import CartIcon from '../components/CartIcon';
// import PincodeModal from '../components/PincodeModal';
// import { usePincode } from '../context/PincodeContext';
// import LocationHeader from '../components/LocationHeader';
// import HomeScreenHeader from '../components/HomeScreenHeader'; // Import the beautiful header

// const HomeScreen = ({ navigation }) => {
//   const { pincode, isLoadingPincode } = usePincode();
//   const [isPincodeModalVisible, setIsPincodeModalVisible] = useState(false);

//   const [homeData, setHomeData] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');

//   const loadData = useCallback(async (currentPincode) => {
//     if (!currentPincode) return;
//     setIsLoading(true);
//     setError('');
//     try {
//       const response = await mlmService.getHomeScreenData(currentPincode);
//       if (response && response.status) {
//         setHomeData(response.data);
//       } else {
//         console.log("Failed to load data ssfd")
//         setError(response.message || "Failed to load data.");
//       }
//     } catch (e) {
//       setError(e.message || "An error occurred.");
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (!isLoadingPincode && pincode) {
//       loadData(pincode);
//     }
//   }, [pincode, isLoadingPincode, loadData]);

//   // Set the dynamic header with location and cart icon
//   useEffect(() => {
//     navigation.setOptions({
//         headerTitle: () => <LocationHeader onPress={() => setIsPincodeModalVisible(true)} />,
//         headerRight: () => <View style={{ marginRight: 15 }}><CartIcon /></View>,
//         headerShadowVisible: false,
//         headerTitleAlign: 'left',
//         headerLeft: () => null,
//         headerStyle: { backgroundColor: 'white' }
//     });
//   }, [navigation]);

//   if (isLoadingPincode) {
//     return <View style={styles.centeredLoader}><ActivityIndicator size="large" color="#0CA201" /></View>;
//   }

//   // Helper function to render each product carousel
//   const renderProductCarousel = ({ item }) => (
//     <ProductCarousel
//       key={item.id}
//       section={item}
//       onProductPress={(product) => navigation.navigate('ProductDetails', { product })}
//       onSeeAllPress={(s) => navigation.navigate('CategoryProducts', { categoryId: s.id, categoryName: s.title.replace('Best in ', '') })}
//     />
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <PincodeModal
//         visible={!pincode || isPincodeModalVisible}
//         onDismiss={() => setIsPincodeModalVisible(false)}
//       />

//       {isLoading && !homeData ? (
//         <View style={styles.centeredLoader}><ActivityIndicator size="large" color="#0CA201" /></View>
//       ) : error ? (
//         <View style={styles.centeredLoader}>
//           <Text style={styles.errorText}>{error}</Text>
//           <TouchableOpacity onPress={() => loadData(pincode)}>
//             <Text style={styles.retryText}>Tap to retry</Text>
//           </TouchableOpacity>
//         </View>
//       ) : homeData && (
//         <>
//           {/* --- THE CORRECT LAYOUT USING FLATLIST --- */}
//           <FlatList
//             data={homeData.productSections}
//             renderItem={renderProductCarousel}
//             keyExtractor={(item) => item.id.toString()}
//             ListHeaderComponent={
//               // The new, beautiful header component is rendered here
//               <HomeScreenHeader 
//                 banners={homeData.banners} 
//                 categories={homeData.categories} 
//                 navigation={navigation}
//               />
//             }
//             showsVerticalScrollIndicator={false}
//             contentContainerStyle={styles.listContent}
//             refreshControl={
//               <RefreshControl refreshing={isLoading} onRefresh={() => loadData(pincode)} colors={["#0CA201"]} />
//             }
//           />
//           <FloatingCartBar />
//         </>
//       )}
//     </SafeAreaView>
//   );
// };

// // --- STYLES FOR THE SCREEN ---
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#FFFFFF' },
//   centeredLoader: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
//   listContent: { paddingBottom: 80 },
//   errorText: { fontSize: 16, color: '#D32F2F', textAlign: 'center', marginBottom: 15 },
//   retryText: { fontSize: 16, color: '#007bff', fontWeight: 'bold' },
// });

// export default HomeScreen;









import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import {
  StyleSheet, SafeAreaView, FlatList,
  View, Text, ActivityIndicator, RefreshControl, TouchableOpacity, Platform
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mlmService } from '../services/mlmService';
import ProductCarousel from '../components/ProductCarousel';
import FloatingCartBar from '../components/FloatingCartBar';
import CartIcon from '../components/CartIcon';
import PincodeModal from '../components/PincodeModal';
import { usePincode } from '../context/PincodeContext';
import LocationHeader from '../components/LocationHeader';
import HomeScreenHeader from '../components/HomeScreenHeader';
import HomeSearchBar from '../components/HomeSearchBar';
import Icon from 'react-native-vector-icons/Ionicons';
import { getFavoriteCategoryId } from '../services/userAffinityService';

const HOME_CACHE_PREFIX = '@earn24_home_cache_v1_';

const HomeScreen = ({ navigation }) => {
  const { pincode, isLoadingPincode, hasSelectedLocation } = usePincode();
  const [isPincodeModalVisible, setIsPincodeModalVisible] = useState(false);
  const hasAutoPromptedLocationRef = useRef(false);
  const insets = useSafeAreaInsets();

  const flatListRef = useRef(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const isIos = Platform.OS === 'ios';
  const tabHeight = isIos
    ? (insets.bottom > 0 ? 55 + insets.bottom : 65)
    : (insets.bottom > 0 ? 60 + insets.bottom : 65);
  const scrollTopBottom = tabHeight + 10 + 75; // dynamic offset above FloatingCartBar

  const handleScroll = (event) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setShowScrollTop(offsetY > 400); // Show button when scrolled down 400px
  };

  const scrollToTop = () => {
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const [homeData, setHomeData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  // Auto-refresh dynamic sections (Recently Viewed & Buy Again) when screen regains focus
  useFocusEffect(
    useCallback(() => {
      setRefreshKey(prev => prev + 1);
    }, [])
  );

  // --- STATE TO REMEMBER THE SELECTED CATEGORY ---
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  const handleCategorySelect = useCallback((categoryId) => {
    setSelectedCategoryId(categoryId);
  }, []);

  const applyCategorySelection = useCallback((categories, favCatId) => {
    if (Array.isArray(categories) && categories.length > 0) {
      const hasFav = favCatId && categories.some(c => c.id === favCatId);
      const initialCatId = hasFav ? favCatId : categories[0].id;
      setSelectedCategoryId(initialCatId);
    }
  }, []);

  const loadData = useCallback(async (currentPincode, { useCache = true } = {}) => {
    const activePin = currentPincode || 'ALL';
    const cacheKey = `${HOME_CACHE_PREFIX}${activePin}`;
    let hasWarmCache = false;
    setError('');

    const favPromise = getFavoriteCategoryId().catch(() => null);

    if (useCache) {
      try {
        const [cachedJson, favCatId] = await Promise.all([
          AsyncStorage.getItem(cacheKey),
          favPromise,
        ]);
        if (cachedJson) {
          const parsedCache = JSON.parse(cachedJson);
          if (parsedCache && Array.isArray(parsedCache.categories)) {
            setHomeData(parsedCache);
            applyCategorySelection(parsedCache.categories, favCatId);
            hasWarmCache = true;
          }
        }
      } catch (cacheErr) {
        // Ignore stale/corrupt cache and fall through to network fetch
      }
    }

    if (!hasWarmCache) {
      setIsLoading(true);
    }

    try {
      const [response, favCatId] = await Promise.all([
        mlmService.getHomeScreenData(activePin),
        favPromise,
      ]);
      if (response && response.status) {
        setHomeData(response.data);
        applyCategorySelection(response.data?.categories, favCatId);
        AsyncStorage.setItem(cacheKey, JSON.stringify(response.data)).catch(() => {});
      } else if (!hasWarmCache) {
        setError(response?.message || "Failed to load data.");
      }
    } catch (e) {
      if (!hasWarmCache) {
        setError(e.message || "An error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [applyCategorySelection]);

  useEffect(() => {
    if (!isLoadingPincode) {
      if (!hasSelectedLocation && !hasAutoPromptedLocationRef.current) {
        hasAutoPromptedLocationRef.current = true;
        setIsPincodeModalVisible(true);
      }
      loadData(pincode || 'ALL', { useCache: true });
    }
  }, [pincode, isLoadingPincode, hasSelectedLocation, loadData]);

  useEffect(() => {
    navigation.setOptions({
      headerTitle: () => <LocationHeader onPress={() => setIsPincodeModalVisible(true)} />,
      headerRight: () => <View style={{ marginRight: 15 }}><CartIcon /></View>,
      headerShadowVisible: false,
      headerTitleAlign: 'left',
      headerLeft: () => null,
      headerStyle: { backgroundColor: 'white' }
    });
  }, [navigation]);

  const filteredProductSections = useMemo(() => {
    if (!homeData?.productSections || !selectedCategoryId) {
      return [];
    }
    const sections = homeData.productSections.filter(
      section => section.parent_category_id === selectedCategoryId
    );
    return sections;
  }, [homeData, selectedCategoryId]);

  if (isLoadingPincode) {
    return <View style={styles.centeredLoader}><ActivityIndicator size="large" color="#0CA201" /></View>;
  }

  const renderProductCarousel = ({ item }) => (
    <ProductCarousel
      key={item.id}
      section={item}
      onProductPress={(product) => navigation.navigate('ProductDetails', {
        product: {
          ...product,
          id: product.id || product.product_id,
          product_id: product.product_id || product.id,
          seller_name: product.seller_name || product.merchant_business_name || 'Earn24 Official',
          merchant_business_name: product.merchant_business_name || product.seller_name || 'Earn24 Official',
          variants: Array.isArray(product.variants) ? product.variants : []
        }
      })}
      onSeeAllPress={(s) => navigation.navigate('CategoryProducts', {
        categoryId: s.category_id || s.parent_category_id || selectedCategoryId,
        categoryName: s.title.replace('Best in ', '')
      })}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <PincodeModal
        visible={isPincodeModalVisible}
        onDismiss={() => setIsPincodeModalVisible(false)}
      />

      {isLoading && !homeData ? (
        <View style={styles.centeredLoader}><ActivityIndicator size="large" color="#0CA201" /></View>
      ) : error ? (
        <View style={styles.centeredLoader}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={() => loadData(pincode, { useCache: false })}>
            <Text style={styles.retryText}>Tap to retry</Text>
          </TouchableOpacity>
        </View>
      ) : homeData && (
        <>
          {/* --- STICKY TOP SEARCH BAR (ALWAYS ACCESSIBLE WHILE SCROLLING) --- */}
          <HomeSearchBar navigation={navigation} />

          <FlatList
            ref={flatListRef}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            data={filteredProductSections}
            renderItem={renderProductCarousel}
            keyExtractor={(item) => item.id.toString()}
            ListHeaderComponent={
              <HomeScreenHeader
                banners={homeData.banners}
                categories={homeData.categories}
                navigation={navigation}
                selectedCategoryId={selectedCategoryId}
                onCategorySelect={handleCategorySelect}
                productSections={homeData.productSections}
                topBvDeals={homeData.topBvDeals}
                refreshKey={refreshKey}
              />
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl refreshing={isLoading} onRefresh={() => loadData(pincode, { useCache: false })} colors={["#0CA201"]} />
            }
          />
          {showScrollTop && (
            <TouchableOpacity style={[styles.scrollTopButton, { bottom: scrollTopBottom }]} onPress={scrollToTop}>
              <Icon name="arrow-up" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          )}
          <FloatingCartBar />
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  sectionHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 15,
    paddingHorizontal: 20
  },
  sectionHeaderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111'
  },
  sectionHeaderSeeAll: {
    color: '#0CA201',
    fontWeight: 'bold'
  },
  gridRowContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    justifyContent: 'space-between'
  },
  gridRowItem: {
    width: '48%',
    marginBottom: 15
  },
  gridRowItemPlaceholder: {
    width: '48%',
    backgroundColor: 'transparent',
    marginBottom: 15
  },
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  centeredLoader: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  listContent: { paddingBottom: 80 },
  errorText: { fontSize: 16, color: '#D32F2F', textAlign: 'center', marginBottom: 15 },
  retryText: { fontSize: 16, color: '#007bff', fontWeight: 'bold' },
  scrollTopButton: {
    position: 'absolute',
    bottom: 90, // Places it just above the FloatingCartBar
    right: 20,
    backgroundColor: '#0CA201',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});

export default HomeScreen;