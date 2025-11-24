import { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import AntDesign from '@expo/vector-icons/AntDesign';
import AppButton from '../components/AppButton';
import FormControl from '../components/FormControl';

import { booksApi } from '../api/booksApi';

const AddBookScreen = ({ closeNewBookModal, onCreateSuccess, selectedItem }) => {
  const [form, setForm] = useState({
    bookName: '',
    authorName: '',
    coverUrl: '',
    price: '',
  });

  useEffect(() => {
    if (selectedItem) {
      setForm({
        bookName: selectedItem.book_title || '',
        authorName: selectedItem.name_of_author || '',
        coverUrl: selectedItem.cover || '',
        price: selectedItem.price_of_book?.toString() || '',
      });
    } else {
      setForm({
        bookName: '',
        authorName: '',
        coverUrl: '',
        price: '',
      });
    }
  }, [selectedItem]);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const createBook = (data) => {
    booksApi.create({
      data,
      onSuccess: () => {
        closeNewBookModal();
        onCreateSuccess();
      },
      onError: (error) => {
        console.log('Error creating book:', error);
      }
    });
  };

  const updateBook = (data) => {
    booksApi.update({
      id: selectedItem.id,
      data,
      onSuccess: () => {
        closeNewBookModal();
        onCreateSuccess();
      },
      onError: (error) => {
        console.log('Error updating book:', error);
      }
    });
  };

  const handleSubmit = () => {
    const data = {
      book_title: form.bookName,
      name_of_author: form.authorName,
      cover: form.coverUrl,
      price_of_book: Number(form.price) || 0,
    };

    selectedItem ? updateBook(data) : createBook(data);
  };

  return (
    <SafeAreaView>
      <View style={styles.bookScreenHolder}>
        <AntDesign style={styles.closeModal} name="close" size={24} color="black" onPress={closeNewBookModal}/>

        <Text style={styles.title}>
          {selectedItem ? 'Update book' : 'Add new book'}
        </Text>

        <FormControl value={form.bookName} onChangeText={(value) => handleChange('bookName', value)}
                     placeholder={'Book Name'}/>
        <FormControl value={form.authorName} onChangeText={(value) => handleChange('authorName', value)}
                     placeholder={'Author Name'}/>
        <FormControl value={form.coverUrl} onChangeText={(value) => handleChange('coverUrl', value)}
                     placeholder={'Cover Image'}/>
        <FormControl value={form.price} onChangeText={(value) => handleChange('price', value)}
                     placeholder={'Book Price'} keyboardType={'numeric'}/>

        <AppButton title={selectedItem ? 'Update book' : 'Create book'} onPress={handleSubmit}/>
      </View>
    </SafeAreaView>
  );
};

export default AddBookScreen;

const styles = StyleSheet.create({
  bookScreenHolder: {
    width: '100%',
    paddingHorizontal: 15,
    paddingTop: 40,
  },

  closeModal: {
    position: 'absolute',
    right: 15,
    top: 5,
  },

  title: {
    fontWeight: 'bold',
    fontSize: 20,
    paddingBottom: 15,
  },
});

