import { useEffect, useState } from 'react'
import './App.css'
import type { User } from './type/types'

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [nev, setNev] = useState("");
  const [osztaly, setOsztaly] = useState("");
  const [ujKredit, setKredit] = useState(0);
  const [kreditModositasMegjelenes, setKreditModositas] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(users[0]); 
  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("http://localhost:3000/users");
        if (!response.ok) {
          throw new Error("Hiba az adatok betöltésénél");
        }
        const data = await response.json() as User[];
        setUsers(data);
      }
      catch (error) {
        if (error instanceof Error) {
          console.error(error);
        }
      }
    }
    load()
  }, []);
  async function felhasznaloFelvetel(e) {
    e.preventDefault();
    const ujFelhasznalo = {
      nev,
      osztaly,
      kredit: ujKredit,
      tankoteles: true
    }
    try {
      const response = await fetch("http://localhost:3000/users", {
        "method": "POST",
        "headers": {
          "Content-Type": "application/json"
        },
        "body": JSON.stringify(ujFelhasznalo)
      });
      if (!response.ok) {
        throw new Error("Hiba az adatfelvételnél");
      }
      const felhasznalo = await response.json() as User;
      setUsers((elozo) => [...elozo, felhasznalo]);
    }
    catch (error) {
      if (error instanceof Error) {
        console.error(error);
      }
    }
    finally {
      setNev("");
      setOsztaly("");
      setKredit(0);
    }

    console.log(ujFelhasznalo)
  }

  async function handleTorles(id: string) {
    if (!confirm("Biztosan törölni szeretnéd a felhasználót?")) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3000/users/${id}`, {
        "method": "DELETE"
      });
      if (!response.ok) {
        throw new Error("Hiba a törlésnél");
      }
      setUsers(elozo => elozo.filter(user => user.id != id));
    }
    catch (error) {
      if (error instanceof Error) {
        console.error(error);
      }
    }
  }

  async function handleKredit(user: User) {
    if (!confirm(`Biztosan szeretnéd növelni ${user.nev} kreditét?`)) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3000/users/${user.id}`, {
        "method": "PATCH",
        "headers": {
          "Content-Type": "application/json"
        },
        "body": JSON.stringify({ kredit: user.kredit + 1000 })
      });
      if (!response.ok) {
        throw new Error("Hiba a kredit módosításnál");
      }
      setUsers(elozo => elozo.map(u =>
        u.id === user.id ? { ...u, kredit: user.kredit + 1000 } : u
      ))
    }
    catch (error) {
      if (error instanceof Error) {
        console.error(error);
      }
    }
  }

  async function handleKreditLe(user: User) {
    if (!confirm(`Biztosan szeretnéd csökkenteni ${user.nev} kreditét?`)) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3000/users/${user.id}`, {
        "method": "PATCH",
        "headers": {
          "Content-Type": "application/json"
        },
        "body": JSON.stringify({ kredit: (user.kredit - 1000 < 0 ? 0 : user.kredit) })
      });
      if (!response.ok) {
        throw new Error("Hiba a kredit módosításnál");
      }
      setUsers(elozo => elozo.map(u =>
        u.id === user.id ? { ...u, kredit: (user.kredit - 1000 < 0 ? 0 : user.kredit) } : u
      ))
    }
    catch (error) {
      if (error instanceof Error) {
        console.error(error);
      }
    }
  }

  async function handleKreditNulla(user: User) {
    if (!confirm(`Biztosan szeretnéd nullázni ${user.nev} kreditét?`)) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3000/users/${user.id}`, {
        "method": "PATCH",
        "headers": {
          "Content-Type": "application/json"
        },
        "body": JSON.stringify({ kredit: 0 })
      });
      if (!response.ok) {
        throw new Error("Hiba a kredit módosításnál");
      }
      setUsers(elozo => elozo.map(u =>
        u.id === user.id ? { ...u, kredit: 0 } : u
      ))
    }
    catch (error) {
      if (error instanceof Error) {
        console.error(error);
      }
    }
  }

  async function handleTankoteles(user: User) {
    if (!confirm(`Biztosan szeretnéd megváltoztatni ${user.nev} tankötelezettségét?`)) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3000/users/${user.id}`, {
        "method": "PATCH",
        "headers": {
          "Content-Type": "application/json"
        },
        "body": JSON.stringify({ tankoteles: !user.tankoteles })
      });
      if (!response.ok) {
        throw new Error("Hiba a tanköteles módosításnál");
      }
      setUsers(elozo => elozo.map(u =>
        u.id === user.id ? { ...u, tankoteles: !user.tankoteles } : u
      ))
    }
    catch (error) {
      if (error instanceof Error) {
        console.error(error);
      }
    }
  }
  async function handleKreditModositas(user: User) {
    if (!confirm(`Biztosan szeretnéd megváltoztatni ${user.nev} kreditét?`)) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3000/users/${user.id}`, {
        "method": "PATCH",
        "headers": {
          "Content-Type": "application/json"
        },
        "body": JSON.stringify({ kredit: ujKredit })
      });
      if (!response.ok) {
        throw new Error("Hiba a kredit módosításnál");
      }
      setUsers(elozo => elozo.map(u =>
        u.id === user.id ? { ...u, kredit: ujKredit } : u
      ))
    }
    catch (error) {
      if (error instanceof Error) {
        console.error(error);
      }
    }
  }

  return (
    <>
      <div className="container">
        <h1>Felhasználók</h1>
        <h2>Felhasználók listája</h2>
        <table className='table table-hover table-bordered'>
          <thead>
            <tr>
              <th>Név</th>
              <th>Osztály</th>
              <th>Kredit</th>
              <th>Tanköteles?</th>
              <th>Műveletek</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.nev}</td>
                <td>{user.osztaly}</td>
                <td>{user.kredit}</td>
                <td>{user.tankoteles ? "✅" : "❌"}</td>
                <td>
                  <button className='btn btn-danger' onClick={() => handleTorles(user.id)}>
                    ❌Törlés
                  </button>
                  <button className='btn btn-primary' onClick={() => handleKredit(user)}>
                    +1000
                  </button>
                  <button className='btn btn-primary' onClick={() => handleKreditLe(user)}>
                    -1000
                  </button>
                  <button className='btn btn-primary' onClick={() => handleKreditNulla(user)}>
                    0
                  </button>
                  <button className='btn btn-primary' onClick={() => handleTankoteles(user)}>
                    !Tanköteles
                  </button>
                  <button className='btn btn-primary' onClick={() => {
                    setKreditModositas(elozo => !elozo);
                    setCurrentUser(user)
                  }}>
                    Saját kredit megadása
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>{!kreditModositasMegjelenes ? "Felhasználó felvétele" : "Kredit módosítás"}</h2>

        {!kreditModositasMegjelenes ? <form onSubmit={felhasznaloFelvetel}>
          <label htmlFor="nev" className="form-label">Név</label>
          <input type="text" name='nev' className='form-control' value={nev} onChange={(e) => setNev(e.target.value)} />
          <label htmlFor="osztaly" className='form-label'>Osztály</label>
          <input type="text" name='osztaly' className='form-control mb-3' value={osztaly} onChange={(e) => setOsztaly(e.target.value)} />
          <label htmlFor="kredit" className='form-label'>Kredit</label>
          <input type="text" name='kredit' className='form-control mb-3' min={0} value={ujKredit} onChange={(e) => setKredit(parseInt(e.target.value))} />
          <button type="submit" className='btn btn-primary' >Felvétel</button>
          </form>
          :
          <form onSubmit={() => handleKreditModositas(currentUser)}>
            <label htmlFor="kredit" className='form-label'>Kredit</label>
            <input type="text" name='kredit' className='form-control mb-3' min={0} value={ujKredit} onChange={(e) => setKredit(Number.isNaN(parseInt(e.target.value)) ? 0 : parseInt(e.target.value))} />
            <button type='submit' className='btn btn-primary'>Módosítás</button>
          </form>}
        </div>
    </>
  )  
}

export default App
