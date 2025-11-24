import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';

const BookCard = ({ id, authorName, price, imageUrl, title, onDeleteItem, onUpdateItem }) => {
  return (
    <View style={styles.container}>
      <Image
        source={{ url: imageUrl }}
        style={styles.coverImage}
      />

      <View style={styles.detailsContainer}>
        <Text style={styles.bookName}>{title}</Text>
        <Text style={styles.authorName}>{authorName}</Text>
        <Text style={styles.price}>{price}$</Text>
      </View>

      {/* Delete And Edit Buttons */}
      <View style={styles.delEditContainer}>
        <TouchableOpacity style={styles.circleButton} onPress={() => onDeleteItem(id)}>
          <MaterialIcons name="delete-outline" size={22} color="red"/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.circleButton} onPress={() => onUpdateItem(id)}>
          <AntDesign name="edit" size={22} color="#25a"/>
        </TouchableOpacity>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    margin: 10,
  },
  coverImage: {
    height: 120,
    width: '25%',
    borderRadius: 8,
    marginRight: 10,
    resizeMode: 'cover'
  },
  detailsContainer: {
    flex: 1,
    marginHorizontal: 10,
    marginTop: 10,
  },
  bookName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  authorName: {
    fontSize: 14,
    color: '#888',
    marginVertical: 3,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#25a',
  },
  delEditContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleButton: {
    height: 35,
    width: 35,
    borderRadius: 15,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginStart: 10,
  }
});

export default BookCard;