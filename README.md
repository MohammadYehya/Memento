<div align="center">
    <img src="gitassets/Memento.webp" alt="Memento Logo" width="150" height="150"/>

# Memento
![NextJS](https://img.shields.io/badge/NextJS-black?logo=next.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-00BBFF.svg?logo=tailwindcss&logoColor=white)
![ShadCNUI](https://img.shields.io/badge/Shadcn%2Fui-000000?logo=shadcnui&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)
<br>
![Last Commit](https://img.shields.io/github/last-commit/mohammadyehya/Memento)
![Issues](https://img.shields.io/github/issues/mohammadyehya/Memento)
![Contributors](https://img.shields.io/github/contributors/mohammadyehya/Memento)
![Stars](https://img.shields.io/github/stars/mohammadyehya/Memento)
</div>

**Memento** is a user-friendly web application that allows users to sign in, upload photos, and save favorites—making it easier to preserve and relive cherished memories.

---

### Table of Contents

- [Installation](#installation)
- [SupabaseSetup](#supabasesetup)
- [Images](#images)
- [Credits](#credits)

---

### Installation

1. Clone the Repository 

```bash
git clone https://github.com/MohammadYehya/Memento.git
cd Memento
```

2. Install dependencies
```bash
npm i
```

3. Set up a Supabase Project to generate URL & Key to put in .env.local
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

4. Start the application
```bash
npm run build
npm run start
```

---

### SupabaseSetup

1. Set the Email Template link
```
{{ .SiteURL }}/api/auth/confirm?token_hash={{ .TokenHash }}&type=email&next={{ .SiteURL }}
```

2. Create new prviate bucket and add policies
```postgresql
SELECT, authenticated, ((bucket_id = 'photos'::text) AND (auth.uid() IS NOT NULL) AND (name ~~ (('user_uploads/'::text || auth.uid()) || '/%'::text)))

INSERT, authenticated, ((bucket_id = 'photos'::text) AND (auth.uid() IS NOT NULL) AND (name ~~ (('user_uploads/'::text || auth.uid()) || '/%'::text)))

DELETE, authenticated, ((bucket_id = 'photos'::text) AND ((name ~~ (('user_uploads/'::text || auth.uid()) || '/%'::text)) OR (name ~~ (('user_uploads/'::text || auth.uid()) || '/%/%::text'::text))))
```

3. Create a Relational Table and set policies in the sql editor
```postgresql
create table favorites (
    id SERIAL primary key,
    user_id uuid references auth.users (id),
    photo_name varchar 
)

create policy insert_favorite on favorites for insert with check (auth.uid() = user_id);
create policy select_favorite on favorites for select using (auth.uid() = user_id);
create policy delete_favorite on favorites for delete using (auth.uid() = user_id);
```

---

### Images



---

### Contributions  
Contributions are welcome! If you'd like to contribute:  
1. Fork the repository  
2. Create a new branch
3. Commit changes  
4. Push and submit a pull request  

---

### Credits
#### Collaborators
<a href="https://github.com/mohammadyehya/Memento/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=mohammadyehya/Memento" />
</a>

---