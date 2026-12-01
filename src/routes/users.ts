export class User {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly email: string,
  ) { }
}


export class UsersController {

  private readonly users = [
    new User(1, "Ana García", "ana.garcia@example.com"),
    new User(2, "Luis Martínez", "luis.martinez@example.com"),
    new User(4, 'Lios menagjes', 'luis@gmail.com'),
    new User(5, 'Senior developer', 'Cholo@gmail.com')
  ];

  getAll(): User[] {
    return this.users;
  }

  CreateAdd(dto: any) {
    console.log(dto) 
    return dto
  } 
  DeleteZone () {
    console.log('se tiene que pasar el datos ')  
    return {    }
  }

}
