function AvatarCard({avatar, level = "Rookiee"}){
  return (
    <>
      <h3> {avatar.name} </h3>
      <div>{avatar.initials}</div>
      <p> {avatar.role} </p>
      <p> level: {level} </p>
    </>
  );
}

export default AvatarCard;