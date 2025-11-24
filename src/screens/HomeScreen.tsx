import { useEffect, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, Modal } from 'react-native';
import { booksApi } from '../api/booksApi';
import AddButton from '../components/AddButton';
import BookCard from '../components/BookCard';
import AddBookScreen from './AddBookScreen';

const HomeScreen = () => {
  const [bookList, setBookList] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const fetchBooks = () => {
    booksApi.getList({
      onSuccess: books => setBookList(books),
      onError: error => console.log('Error fetching books:', error)
    });
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const onDeleteItem = (id) => {
    booksApi.deleteBook({
      id,
      onSuccess: () => {
        fetchBooks();
      },
      onError: (error) => console.log(error)
    });
  };

  const onUpdateItem = (id) => {
    const item = bookList.find(item => item.id === id);
    setSelectedItem(item);
    showBookModal();
  };

  const showBookModal = () => {
    setModalVisible(true);
  };

  const closeNewBookModal = () => {
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {
        bookList.length === 0 ? (
          <Text>Loading...</Text>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={bookList}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) =>
              <BookCard
                id={item.id}
                authorName={item.name_of_author}
                price={item.price_of_book}
                imageUrl={item.cover}
                title={item.book_title}
                onDeleteItem={onDeleteItem}
                onUpdateItem={onUpdateItem}
              />
            }
          />
        )
      }

      <AddButton onPress={() => {
        setSelectedItem(null);
        showBookModal();
      }}/>

      <Modal visible={modalVisible} animationType="slide">
        <AddBookScreen
          closeNewBookModal={closeNewBookModal}
          onCreateSuccess={fetchBooks}
          selectedItem={selectedItem}
        />
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 10,
  },
});

export default HomeScreen;