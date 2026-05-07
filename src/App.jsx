import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/public'
import Home from './pages/public'
import Books from './pages/public/books'
import Login from './pages/auth/login'
import Register from './pages/auth/register'
import Dashboard from './pages/admin'
import BookCreate from './pages/admin/books/create'
import GenresCreate from './pages/admin/genre/create'
import GenreEdit from './pages/admin/genre/edit'
import AuthorCreate from './pages/admin/author/create'
import AuthorEdit from './pages/admin/author/edit'
import AdminLayout from './layouts/admin'
import AdminBooks from './pages/admin/books'
import AdminAuthor from './pages/admin/author'
import AdminGenres from './pages/admin/genre'
import BookEdit from './pages/admin/books/edit'
import ShowBook from './pages/public/books/show'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="books">
              <Route index element={<Books />} />
              <Route path="show/:id" element={<ShowBook />} />
            </Route>
          </Route>
          {/* Auth Routes */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* Admin Routes */}
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="books">
              <Route index element={<AdminBooks />} />
              <Route path="create" element={<BookCreate />} />
              <Route path="edit/:id" element={<BookEdit />} />
            </Route>

            <Route path="author">
              <Route index element={<AdminAuthor />} />
              <Route path="create" element={<AuthorCreate />} />
              <Route path="edit/:id" element={<AuthorEdit />} />
            </Route>

            <Route path="genres">
              <Route index element={<AdminGenres />} />
              <Route path="create" element={<GenresCreate />} />
              <Route path="edit/:id" element={<GenreEdit />} />
            </Route>


          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;