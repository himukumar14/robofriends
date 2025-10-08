import Card from './Card';

const Cardlist = ({ robots }) => {
    return (
        <div className='flex flex-wrap justify-center'>
            {
                robots.map((user, i) => {
                    return (
                        <Card
                            key={i}
                            id={robots[i].id}
                            name={robots[i].name}
                            email={robots[i].email}
                        />
                    );
                })
            }
        </div>
    );
}

export default Cardlist;